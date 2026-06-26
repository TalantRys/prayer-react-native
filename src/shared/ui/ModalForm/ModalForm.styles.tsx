import { COLORS, RADIUS } from '@shared/styles';
import { StyleSheet } from 'react-native';
import { EdgeInsets } from 'react-native-safe-area-context';

export const useStyles = (insets: EdgeInsets) =>
  StyleSheet.create({
    overlay: {
      justifyContent: 'center',
      paddingLeft: 16,
      paddingRight: 16,
      paddingTop: insets.top + 20,
      paddingBottom: insets.bottom + 20,
      flex: 1,
    },
    modal: {
      borderRadius: RADIUS.radius9,
      backgroundColor: COLORS.primary[100],
      paddingTop: 32,
      paddingHorizontal: 24,
      paddingBottom: 40,
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      marginBottom: 28,
    },
    cancel: {},
  });
