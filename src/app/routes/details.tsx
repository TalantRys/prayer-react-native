import { ColumnDetails } from '@entities/columns';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppRoutes } from '@shared/constants';
import { TYPOGRAPHY } from '@shared/styles';
import { UIHeader } from '@shared/ui';

export const DetailsStack = createNativeStackNavigator({
  screenOptions: {
    header: props => <UIHeader {...props} />,
    headerTitleAlign: 'center',
    headerTitleStyle: {
      fontFamily: TYPOGRAPHY.headline1Semibold.fontFamily,
      fontSize: TYPOGRAPHY.headline1Semibold.fontSize,
      fontWeight: undefined,
    },
    // fix empty padding
    headerLeftContainerStyle: {
      paddingLeft: 16,
    },
    headerRightContainerStyle: {
      paddingRight: 16,
    },
  },
  screens: {
    [AppRoutes.ColumnDetails]: ColumnDetails,
  },
});
