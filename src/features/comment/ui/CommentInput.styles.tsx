import { COLORS, RADIUS } from '@shared/styles';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  input: {
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  field: {
    height: 56,
    paddingVertical: 4,
    paddingLeft: 12,
    paddingRight: 4,
    backgroundColor: COLORS.primary[300],
    borderRadius: RADIUS.radius5,
    borderBottomWidth: 0,
  },
});
