import { SignOut } from '@features/sign-out';
import { Followed } from '@pages/followed';
import { MyDesk } from '@pages/my-desk';
import { UsersDesks } from '@pages/users-desks';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppRoutes } from '@shared/constants';
import { COLORS, RADIUS, TYPOGRAPHY } from '@shared/styles';
import {
  MyDesk as MyDeskIcon,
  Subscribers as SubscribersIcon,
  UsersDesks as UsersDesksIcon,
} from '@shared/ui';
import React from 'react';

export const HomeTabs = createBottomTabNavigator({
  screenOptions: {
    headerRight: SignOut,
    // fix empty padding
    headerRightContainerStyle: {
      paddingRight: 16,
    },
    animation: 'shift',
    tabBarActiveTintColor: COLORS.primary[800],
    tabBarInactiveTintColor: COLORS.primary[600],
    tabBarLabelStyle: {
      marginTop: 4,
      fontWeight: undefined,
      ...TYPOGRAPHY.caption1Regular,
    },
  },
  screens: {
    [AppRoutes.MyDesk]: {
      screen: MyDesk,
      options: {
        title: 'My desk',
        tabBarIcon: ({ color }) => <MyDeskIcon color={color} />,
      },
    },
    [AppRoutes.UsersDesks]: {
      screen: UsersDesks,
      options: {
        title: 'Users desks',
        tabBarIcon: ({ color }) => <UsersDesksIcon color={color} />,
      },
    },
    [AppRoutes.Followed]: {
      screen: Followed,
      options: {
        title: 'Followed',
        tabBarIcon: ({ color }) => <SubscribersIcon color={color} />,
      },
    },
  },
}).with(({ Navigator }) => {
  const { top, bottom } = useSafeAreaInsets();

  return (
    <Navigator
      screenOptions={{
        tabBarStyle: {
          boxShadow: COLORS.shadow1,
          backgroundColor: COLORS.primary[100],
          borderTopLeftRadius: RADIUS.radius8,
          borderTopRightRadius: RADIUS.radius8,
          paddingHorizontal: 20,
          paddingTop: 12,
          height: 70 + bottom,
        },
      }}
    />
  );
});
