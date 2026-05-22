import { cards, COLORS } from '@shared/styles';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    ...cards.wrapper,
  },
  pressed: {
    backgroundColor: COLORS.primary[300],
  },
  highlight: {
    boxShadow: COLORS.shadow2,
  },
  disabled: {
    color: COLORS.primary[400],
  },
  field: {},
});
