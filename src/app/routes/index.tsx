import {
  createStaticNavigation,
  StaticParamList,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Followed } from '@pages/followed';
import { LogIn, Registration } from '@pages/log-in';
import { MyDesk } from '@pages/my-desk';
import { UsersDesks } from '@pages/users-desks';
import { UiKit } from '@pages/ui-kit';
import { AppRoutes } from '@shared/constants';
import { CustomHighlightProvider } from '@shared/ui';

const RootStack = createNativeStackNavigator({
  initialRouteName: AppRoutes.UIKit,
  layout: props => {
    return <CustomHighlightProvider>{props.children}</CustomHighlightProvider>;
  },
  screens: {
    [AppRoutes.LogIn]: {
      screen: LogIn,
      options: {
        headerShown: false,
      },
    },
    [AppRoutes.Registration]: {
      screen: Registration,
      options: {
        headerShown: false,
      },
    },
    [AppRoutes.MyDesk]: MyDesk,
    [AppRoutes.UsersDesks]: UsersDesks,
    [AppRoutes.Followed]: Followed,
    [AppRoutes.UIKit]: UiKit,
  },
});

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export const Navigation = createStaticNavigation(RootStack);
