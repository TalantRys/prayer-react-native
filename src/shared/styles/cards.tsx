import { StyleSheet } from 'react-native';
import { COLORS } from './colors';
import { RADIUS } from './radius';

const WRAPPER_PADDING = 24;
const DELETE_BUTTON_WIDTH = 76;

export default StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary[100],
    borderRadius: RADIUS.radius8,
    padding: WRAPPER_PADDING,
    boxShadow: COLORS.shadow1,
  },
  rightActionView: {
    height: '100%',
    width: DELETE_BUTTON_WIDTH - WRAPPER_PADDING,
    alignItems: 'flex-end',
  },
  rightAction: {
    backgroundColor: COLORS.additional.error,
    height: '100%',
    width: DELETE_BUTTON_WIDTH,
    flex: 1,
    paddingRight: 16,
    borderTopRightRadius: RADIUS.radius8,
    borderBottomRightRadius: RADIUS.radius8,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  rightActionIcon: {},
  swipeable: {
    overflow: 'visible',
  },
});
