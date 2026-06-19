import { BottomTabHeaderProps } from '@react-navigation/bottom-tabs';
import { getHeaderTitle, Header } from '@react-navigation/elements';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import { COLORS } from '@shared/styles';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from './BackButton';

type UIHeaderProps = (NativeStackHeaderProps | BottomTabHeaderProps) & {
  back?: NativeStackHeaderProps['back'];
};

const UIHeader = ({ options, route, back }: UIHeaderProps) => {
  const { top } = useSafeAreaInsets();
  const { ...rest } = options;
  const routeName = getFocusedRouteNameFromRoute(route) ?? 'My Desk';
  const title = getHeaderTitle(options, routeName);

  return (
    <Header
      {...rest}
      back={back}
      title={title}
      // eslint-disable-next-line react/no-unstable-nested-components
      headerLeft={({ onPress }) =>
        back ? <BackButton onPress={onPress} /> : undefined
      }
      headerStyle={{
        backgroundColor: COLORS.primary[200],
        height: 70 + top,
      }}
      headerShadowVisible={false}
    />
  );
};

export default UIHeader;
