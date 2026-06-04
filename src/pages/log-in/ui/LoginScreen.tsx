import { LoginForm } from '@features/login-form';
import { globalStyles } from '@shared/styles';
import { SafeContainer, Spacer } from '@shared/ui';
import SpriteBackground from '@shared/ui/SpriteBackground';
import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './common.styles';

export default function LoginScreen() {
  const { left, right } = useSafeAreaInsets();

  return (
    <SafeContainer>
      <SpriteBackground
        style={[
          styles.background,
          {
            left,
            right,
          },
        ]}
      />
      <KeyboardAwareScrollView
        bottomOffset={110}
        contentContainerStyle={[globalStyles.flexGrow]}
        keyboardShouldPersistTaps="handled"
      >
        <Spacer flex={1} />
        <LoginForm />
      </KeyboardAwareScrollView>
    </SafeContainer>
  );
}
