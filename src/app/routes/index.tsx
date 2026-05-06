import {
  createStaticNavigation,
  StaticParamList,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Followed } from '@pages/followed';
import { LogIn, Registration } from '@pages/log-in';
import { MyDesk } from '@pages/my-desk';
import { UsersDesks } from '@pages/users-desks';

const RootStack = createNativeStackNavigator({
  initialRouteName: 'LogIn',
  screens: {
    LogIn: {
      screen: LogIn,
      options: {
        headerShown: false,
      },
    },
    Registration: {
      screen: Registration,
      options: {
        headerShown: false,
      },
    },
    MyDesk,
    UsersDesks,
    Followed,
  },
});

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export const Navigation = createStaticNavigation(RootStack);
