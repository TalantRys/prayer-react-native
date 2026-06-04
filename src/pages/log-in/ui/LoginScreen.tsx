import { LoginForm } from '@features/login-form';
import { globalStyles } from '@shared/styles';
import { SafeContainer, Spacer } from '@shared/ui';
import SpriteBackground from '@shared/ui/SpriteBackground';
import React from 'react';
import {
  Keyboard,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { styles } from './LoginScreen.styles';

export default function LoginScreen() {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={30}
      style={globalStyles.flex}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={globalStyles.flex}>
          <SpriteBackground style={styles.background} />
          <SafeContainer>
            <Spacer flex={1} />
            <LoginForm />
          </SafeContainer>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
