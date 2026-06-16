import { authActions } from '@entities/auth';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '@shared/store';
import { SafeContainer, UIButton, UIText } from '@shared/ui';
import React from 'react';
import { Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStyles } from './SignOutModal.styles';

const SignOutModal = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const styles = useStyles(insets);

  const close = () => navigation.goBack();
  return (
    <SafeContainer>
      <Pressable style={styles.overlay} onPress={close}>
        <Pressable onPress={e => e.stopPropagation()}>
          <UIText
            textAlign={'center'}
            style={styles.question}
            variant={'body4Regular'}
            color={700}
          >
            Are you sure you want to log out?
          </UIText>
          <UIButton
            style={styles.logOut}
            state={'exit'}
            onPress={() => dispatch(authActions.logout())}
          >
            Log out
          </UIButton>

          <UIButton style={styles.cancel} onPress={close}>
            Cancel
          </UIButton>
        </Pressable>
      </Pressable>
    </SafeContainer>
  );
};

export default SignOutModal;
