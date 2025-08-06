import React from 'react';
import {
  GestureResponderEvent,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';

export type Column<T> = {
  key: keyof T;
  label: string;
  sortable?: boolean;
  customSort?: (props: {
    data: T[];
    direction: 'ASC' | 'DESC';
    sortKey: keyof T;
  }) => void;
  formatter?: (
    value: (typeof T)[keyof T],
    item: T,
    index: number,
  ) => JSX.Element;
  headerFormatter?: (label: string) => JSX.Element;
  flex?: number;
  minWidth?: number;
  onCellPress?: (data: T) => void;
  style?: StyleProp<ViewStyle>;
  headerStyle?: StyleProp<ViewStyle>;
  headerText?: StyleProp<TextStyle>;
  onHeaderPress?: (e: GestureResponderEvent) => void;
  cellText?: StyleProp<TextStyle>;
  customHeaderIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  placeholder?: string | number;
};

type DynamicTableProps<T> = {
  data?: T[];
  columns: Column<T>[];
  customStyles?: CustomStyle;
  emptyPlaceholder?: string;
  selectedRow?: string | number | undefined;
  selector?: string;
  onRowPress?: (data: T) => void;
  draggable?: boolean;
  loading?: boolean;
};

type CustomStyle = {
  row?: StyleProp<ViewStyle>;
  headerCell?: StyleProp<ViewStyle>;
  headerText?: StyleProp<TextStyle>;
  headerRow?: StyleProp<ViewStyle>;
  container?: StyleProp<ViewStyle>;
  cell?: StyleProp<ViewStyle>;
  cellText?: StyleProp<TextStyle>;
};
