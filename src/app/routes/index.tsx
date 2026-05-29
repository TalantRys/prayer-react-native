import { LogIn, Registration } from '@pages/log-in';
import { UiKit } from '@pages/ui-kit';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  createStaticNavigation,
  StaticParamList,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppRoutes } from '@shared/constants';
import { CustomHighlightProvider } from '@shared/ui';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { HomeTabs } from './tabs';

const RootStack = createNativeStackNavigator({
  initialRouteName: AppRoutes.UIKit,
  screens: {
    Home: { screen: HomeTabs },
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
    [AppRoutes.UIKit]: createBottomTabNavigator({
      screenOptions: {
        headerShown: false,
        animation: 'shift',
      },
      screens: {
        UiKit,
        Tabbar: HomeTabs,
      },
    }),
  },
}).with(({ Navigator }) => (
  <GestureHandlerRootView>
    <KeyboardProvider>
      <CustomHighlightProvider>
        <Navigator />
      </CustomHighlightProvider>
    </KeyboardProvider>
  </GestureHandlerRootView>
));

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export const Navigation = createStaticNavigation(RootStack);
