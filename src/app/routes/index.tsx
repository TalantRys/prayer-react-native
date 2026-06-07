import { useIsRegistered, useIsSignedIn, useIsSignedOut } from '@app/model';
import { authActions } from '@entities/auth';
import {
  LoginScreen,
  RegisterFormSuccess,
  RegistrationScreen,
} from '@pages/auth';
import { UiKit } from '@pages/ui-kit';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  createStaticNavigation,
  StaticParamList,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppRoutes } from '@shared/constants';
import { useAppDispatch } from '@shared/store';
import { CustomHighlightProvider, ExitButton } from '@shared/ui';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  KeyboardProvider,
  KeyboardToolbar,
} from 'react-native-keyboard-controller';
import { HomeTabs } from './tabs';

const Logout = () => {
  const dispatch = useAppDispatch();
  return <ExitButton onPress={() => dispatch(authActions.logout())} />;
};

const RootStack = createNativeStackNavigator({
  groups: {
    SignedIn: {
      if: useIsSignedIn,
      screens: {
        [AppRoutes.RegisterSuccess]: {
          if: useIsRegistered,
          screen: RegisterFormSuccess,
          options: {
            headerShown: false,
          },
        },
        [AppRoutes.Home]: { screen: HomeTabs },
      },
      screenOptions: {
        headerRight: Logout,
      },
    },
    SignedOut: {
      if: useIsSignedOut,
      screenOptions: {
        headerShown: false,
      },
      screens: {
        [AppRoutes.Login]: LoginScreen,
        [AppRoutes.Registration]: RegistrationScreen,
      },
    },
  },
  screens: {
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
}).with(({ Navigator }) => {
  return (
    <GestureHandlerRootView>
      <KeyboardProvider>
        <CustomHighlightProvider>
          <Navigator />
        </CustomHighlightProvider>
        <KeyboardToolbar>
          <KeyboardToolbar.Prev />
          <KeyboardToolbar.Next />
          <KeyboardToolbar.Done />
        </KeyboardToolbar>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
});

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export const Navigation = createStaticNavigation(RootStack);
