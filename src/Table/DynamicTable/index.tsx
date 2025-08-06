import React, {useCallback, useMemo, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  Pressable,
  GestureResponderEvent,
} from 'react-native';
import {styles} from './styles';
import {Column, CustomStyle, DynamicTableProps} from './@types';
import {COLORS} from '../../utils/colors';
import {getSum, isEven, orderBy} from '../../utils/index';
import DraggableFlatList, {
  RenderItemParams,
} from 'react-native-draggable-flatlist';
import {vh} from '../../utils/dimensions';
import CustomLoading from '../../CustomLoading';

// Cast components to any to avoid React type conflicts
const ViewComponent = View as any;
const TextComponent = Text as any;
const FlatListComponent = FlatList as any;
const ScrollViewComponent = ScrollView as any;
const PressableComponent = Pressable as any;

const ItemSeparatorComponent = () => {
  return <ViewComponent style={styles.separator} />;
};

const EmptyComponent = ({
  emptyPlaceholder,
}: {
  emptyPlaceholder?: string | undefined;
}) => {
  return (
    <ViewComponent style={styles.container}>
      <TextComponent style={styles.emptyText}>
        {emptyPlaceholder || 'No data available'}
      </TextComponent>
    </ViewComponent>
  );
};

/* eslint-disable @typescript-eslint/no-explicit-any */
const DynamicTable = <T extends Record<string, any>>({
  data = [],
  columns,
  customStyles = {},
  emptyPlaceholder,
  selectedRow,
  onRowPress,
  draggable = false,
  loading,
}: DynamicTableProps<T>) => {
  const [sortedData, setSortedData] = useState<T[]>(data);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: 'ASC' | 'DESC';
  }>({
    key: null,
    direction: 'ASC',
  });

  const flexSum = getSum(
    columns?.map((col) => ({flex: col.flex || 1})),
    'flex',
  );
  const detectType = (value: unknown): 'number' | 'date' | 'string' => {
    if (typeof value === 'number' || !isNaN(Number(value))) {
      return 'number';
    } else if (Date.parse(String(value))) {
      return 'date';
    }
    return 'string';
  };
  const defaultSort = (
    data: T[],
    key: keyof T,
    direction: 'ASC' | 'DESC',
  ): T[] => {
    const type = detectType(data[0]?.[key]);
    return orderBy(data, key, [direction], type);
  };

  const handleSort = ({
    col,
    event,
  }: {
    col: Column<T>;
    event: GestureResponderEvent;
  }) => {
    const {key, customSort, onHeaderPress} = col;
    if (onHeaderPress) {
      return onHeaderPress(event);
    }

    let direction: 'ASC' | 'DESC' = 'ASC';
    if (sortConfig.key === key && sortConfig.direction === 'ASC') {
      direction = 'DESC';
    }

    const sorted = customSort
      ? customSort({data: sortedData, direction, sortKey: key})
      : defaultSort(sortedData, key, direction);

    if (sorted) {
      setSortedData(sorted);
      setSortConfig({key, direction});
    }
  };

  const renderHeader = useCallback(() => {
    return (
      <ViewComponent style={[styles.headerRow, customStyles.headerRow]}>
        {columns.map((col, index) => {
          const {key, label, sortable, customHeaderIcon, headerFormatter} = col;
          const isSorted = sortConfig.key === key;
          const isAscending = sortConfig.direction === 'ASC';

          return (
            <ViewComponent
              key={`header-${index}`}
              style={[
                styles.headerCell,
                customStyles.headerCell,
                {flex: col.flex || 1},
                col.headerStyle,
              ]}>
              <PressableComponent
                onPress={(event) => handleSort({col, event})}
                style={styles.headerItem}>
                <TextComponent
                  style={[
                    styles.headerText,
                    customStyles.headerText,
                    col.headerText,
                  ]}>
                  {headerFormatter ? headerFormatter(label) : label}
                </TextComponent>
                {sortable && (
                  <TextComponent style={styles.sortIcon}>
                    {isSorted ? (isAscending ? '↑' : '↓') : '↕'}
                  </TextComponent>
                )}
              </PressableComponent>
            </ViewComponent>
          );
        })}
      </ViewComponent>
    );
  }, [columns, sortConfig, customStyles]);

  const renderCell = useCallback(
    (item: T, col: Column<T>, index: number) => {
      const value = item[col.key];
      const cellContent = col.formatter
        ? col.formatter(value, item, index)
        : value || col.placeholder || '';

      return (
        <ViewComponent
          style={[
            styles.cell,
            customStyles.cell,
            {flex: col.flex || 1},
            col.style,
          ]}>
          <TextComponent
            style={[
              styles.cellText,
              customStyles.cellText,
              col.cellText,
            ]}>
            {cellContent}
          </TextComponent>
        </ViewComponent>
      );
    },
    [customStyles],
  );

  const renderRow = useCallback(
    (item: T, index: number) => {
      const isSelected = selectedRow === item.id || selectedRow === index;
      const isEvenRow = isEven(index);

      return (
        <PressableComponent
          key={`row-${index}`}
          onPress={() => onRowPress?.(item)}
          style={[
            styles.row,
            customStyles.row,
            isEvenRow && styles.evenRow,
            isSelected && {backgroundColor: COLORS.SELECTED_ROW},
          ]}>
          {columns.map((col, colIndex) => renderCell(item, col, colIndex))}
        </PressableComponent>
      );
    },
    [columns, selectedRow, onRowPress, customStyles, renderCell],
  );

  const DraggableRenderItem = ({item, getIndex, drag}: RenderItemParams<T>) => {
    const index = getIndex();
    return (
      <PressableComponent
        onLongPress={drag}
        onPress={() => onRowPress?.(item)}
        style={[
          styles.row,
          customStyles.row,
          isEven(index) && styles.evenRow,
          selectedRow === item.id && {backgroundColor: COLORS.SELECTED_ROW},
        ]}>
        {columns.map((col, colIndex) => renderCell(item, col, colIndex))}
      </PressableComponent>
    );
  };

  const renderContent = useMemo(() => {
    if (loading) {
      return <CustomLoading />;
    }

    if (sortedData.length === 0) {
      return <EmptyComponent emptyPlaceholder={emptyPlaceholder} />;
    }

    if (draggable) {
      return (
        <DraggableFlatList
          data={sortedData}
          keyExtractor={(item, index) => `row-${index}`}
          renderItem={DraggableRenderItem}
          ItemSeparatorComponent={ItemSeparatorComponent}
        />
      );
    }

    return (
      <FlatListComponent
        data={sortedData}
        keyExtractor={(item, index) => `row-${index}`}
        renderItem={({item, index}) => renderRow(item, index)}
        ItemSeparatorComponent={ItemSeparatorComponent}
      />
    );
  }, [sortedData, loading, emptyPlaceholder, draggable, renderRow, DraggableRenderItem]);

  return (
    <ViewComponent style={[styles.container, customStyles.container]}>
      <ScrollViewComponent
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tableContainer}>
        <ViewComponent style={styles.tableContainer}>
          {renderHeader()}
          {renderContent}
        </ViewComponent>
      </ScrollViewComponent>
    </ViewComponent>
  );
};

export default DynamicTable;
