import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '@shared/constants';
import { ExitButton } from '@shared/ui';
import React from 'react';

const SignOut = () => {
  const navigation = useNavigation();
  return (
    <ExitButton
      onPress={() => {
        navigation.preload(AppRoutes.SignOut);
        navigation.navigate(AppRoutes.SignOut);
      }}
    />
  );
};

export default SignOut;
