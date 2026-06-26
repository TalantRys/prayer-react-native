import { useIsSignedIn, useIsSignedOut } from '@app/model';
import {
  LoginScreen,
  RegisterFormSuccess,
  RegistrationScreen,
} from '@pages/auth';
import { UiKit } from '@pages/ui-kit';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppRoutes } from '@shared/constants';
import { CustomHighlightProvider } from '@shared/ui';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  KeyboardProvider,
  KeyboardToolbar,
} from 'react-native-keyboard-controller';
import { HomeTabs } from './tabs';
import { SignOutModal } from '@features/sign-out';
import { COLORS } from '@shared/styles';
import { DetailsStack } from './details';
import { ColumnForm } from '@entities/columns';

const RootStack = createNativeStackNavigator({
  groups: {
    SignedIn: {
      if: useIsSignedIn,
      screenOptions: {
        headerShown: false,
      },
      screens: {
        [AppRoutes.Home]: HomeTabs,
        [AppRoutes.RegisterSuccess]: RegisterFormSuccess,
        [AppRoutes.Details]: {
          screen: DetailsStack,
          options: {
            animation: 'slide_from_bottom',
          },
        },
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
    Modal: {
      if: useIsSignedIn,
      screenOptions: {
        headerShown: false,
        presentation: 'transparentModal',
        animation: 'fade',
        contentStyle: {
          backgroundColor: COLORS.modalOverlayColor,
        },
      },
      screens: {
        [AppRoutes.ColumnForm]: ColumnForm,
        [AppRoutes.SignOut]: SignOutModal,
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

export type RootStackType = typeof RootStack;

export const Navigation = createStaticNavigation(RootStack);
