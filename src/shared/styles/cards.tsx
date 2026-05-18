import { ViewStyle } from 'react-native';
import { COLORS } from './colors';
import { RADIUS } from './radius';

export const wrapper: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: COLORS.primary[100],
  borderRadius: RADIUS.radius8,
  padding: 24,
  boxShadow: COLORS.shadow1,
};
