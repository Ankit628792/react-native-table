import {normalize, vh, vw} from '../../utils/dimensions';
import {COLORS} from '../../utils/colors';
import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  cell: {
    justifyContent: 'center',
  },
  cellText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: normalize(14),
  },
  container: {
    flex: 1,
    flexGrow: 1,
    borderStyle: 'solid',
    borderColor: COLORS.SECONDARY,
    borderRadius: vh(12),
    backgroundColor: COLORS.WRAPPER,
    overflow: 'hidden',
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.WHITE50,
    fontSize: normalize(20),
    marginTop: vh(40),
  },
  evenRow: {
    backgroundColor: COLORS.TERTIARY,
  },
  footer: {
    padding: vh(8),
  },
  footerText: {
    textAlign: 'center',
  },
  grow: {
    flexGrow: 1,
  },
  headerCell: {
    backgroundColor: COLORS.TRANSPARENT,
  },
  headerIcon: {
    marginTop: vh(2),
  },
  headerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: vh(2),
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: vh(10),
    paddingHorizontal: vw(24),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.SECONDARY,
    zIndex: 1,
    gap: vh(8),
    height: vh(48),
    backgroundColor: COLORS.WRAPPER,
  },
  headerText: {
    color: COLORS.GRAY,
    width: 'auto',
  },
  row: {
    flexDirection: 'row',
    minHeight: vh(50),
    paddingHorizontal: vw(24),
    gap: vh(8),
  },
  selector: {
    zIndex: 1,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.BORDER_SECONDARY,
  },
  sortIcon: {
    marginLeft: vw(5),
  },
  tableContainer: {
    width: '100%',
    position: 'relative',
  },
  wFull: {
    width: '100%',
  },
});
