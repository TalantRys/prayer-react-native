import { COLORS, RADIUS } from '@shared/styles';
import { StyleSheet } from 'react-native';
import { EdgeInsets } from 'react-native-safe-area-context';

export const useStyles = (insets: EdgeInsets) =>
  StyleSheet.create({
    overlay: {
      justifyContent: 'flex-end',
      paddingLeft: 24,
      paddingRight: 24,
      paddingBottom: insets.bottom + 20,
      flex: 1,
    },
    question: {
      flexDirection: 'row',
      paddingVertical: 16,
      paddingHorizontal: 10,
      alignItems: 'center',
      justifyContent: 'center',
      borderTopLeftRadius: RADIUS.radius6,
      borderTopRightRadius: RADIUS.radius6,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.primary[700],
      backgroundColor: COLORS.primary[800],
      gap: 4,
    },
    logOut: {
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
      borderRadius: RADIUS.radius6,
    },
    cancel: {
      marginTop: 8,
    },
  });
