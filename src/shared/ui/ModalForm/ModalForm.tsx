import { useNavigation } from '@react-navigation/native';
import { CloseButton, SafeContainer, UIText } from '@shared/ui';
import React, { PropsWithChildren } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStyles } from './ModalForm.styles';

interface ModalFormProps {
  title: string;
  hasUnsavedChanges: boolean;
  isSuccess: boolean;
}

const ModalForm = ({
  title,
  children,
  hasUnsavedChanges,
  isSuccess,
}: PropsWithChildren<ModalFormProps>) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const styles = useStyles(insets);

  React.useEffect(() => {
    if (isSuccess) {
      navigation.goBack();
      return;
    }
  }, [isSuccess, navigation]);

  React.useEffect(() => {
    if (isSuccess) return;

    const unsubscribe = navigation.addListener('beforeRemove', e => {
      if (!hasUnsavedChanges) {
        return;
      }
      e.preventDefault();

      // Prompt the user before leaving the screen
      Alert.alert(
        'Discard changes?',
        'You have unsaved changes. Are you sure to discard them and leave the screen?',
        [
          {
            text: "Don't leave",
            style: 'cancel',
            onPress: () => {
              // Do nothing
            },
          },
          {
            text: 'Discard',
            style: 'destructive',
            // If the user confirmed, then we dispatch the action we blocked earlier
            // This will continue the action that had triggered the removal of the screen
            onPress: () => navigation.dispatch(e.data.action),
          },
        ],
      );
    });

    return unsubscribe;
  }, [navigation, hasUnsavedChanges, isSuccess]);

  const handleClose = () => {
    navigation.goBack();
  };
  return (
    <SafeContainer>
      <Pressable style={styles.overlay} onPress={handleClose}>
        <Pressable style={styles.modal} onPress={e => e.stopPropagation()}>
          <View style={styles.modalHeader}>
            <UIText variant={'title2SemiBold'} color={800}>
              {title}
            </UIText>
            <CloseButton style={styles.cancel} onPress={handleClose} />
          </View>
          {children}
        </Pressable>
      </Pressable>
    </SafeContainer>
  );
};

export default ModalForm;
