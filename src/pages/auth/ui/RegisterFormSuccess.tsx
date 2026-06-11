import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '@shared/constants';
import { SafeContainer, Spacer, UIButton, UIText, UIView } from '@shared/ui';
import React from 'react';
import { Image, StyleSheet } from 'react-native';

const RegisterFormSuccess = () => {
  const navigation = useNavigation();

  return (
    <SafeContainer style={styles.root}>
      <Spacer flex={1} />

      <UIView style={styles.success}>
        {/* eslint-disable-next-line import/no-internal-modules */}
        <Image source={require('./assets/RegistrationSuccess.png')} />
        <Spacer size={20} />
        <UIText textAlign={'center'} variant={'headline1Semibold'}>
          You have been registered!
        </UIText>
      </UIView>
      <Spacer flex={1} />

      <UIButton
        onPress={() =>
          navigation.navigate(AppRoutes.Home, undefined, { pop: true })
        }
      >
        Get started
      </UIButton>
    </SafeContainer>
  );
};

export default RegisterFormSuccess;

const styles = StyleSheet.create({
  root: {
    paddingLeft: 24,
    paddingRight: 24,
    paddingBottom: 40,
  },
  success: {
    alignItems: 'center',
  },
});
