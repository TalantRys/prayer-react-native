import { Spacer, UIButton } from '@shared/ui';
import { FormInput } from '@shared/ui/Form';
import { ModalForm } from '@shared/ui/ModalForm';
import React from 'react';
import { ColumnInputs, useColumnForm } from '../model';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { globalStyles } from '@shared/styles';

const ColumnForm = () => {
  const { control, onAddColumn, isDirty, isValid, isLoading, isSuccess } =
    useColumnForm();
  return (
    <KeyboardAwareScrollView
      bottomOffset={60}
      contentContainerStyle={globalStyles.flexGrow}
    >
      <ModalForm
        title={'New column'}
        hasUnsavedChanges={isDirty}
        isSuccess={isSuccess}
      >
        <FormInput
          control={control}
          name={ColumnInputs.title}
          inputProps={{
            placeholder: 'Enter titile of column',
            autoCapitalize: 'none',
            autoCorrect: false,
          }}
        />
        <Spacer size={20} />
        <UIButton
          onPress={onAddColumn}
          disabled={isDirty && !isValid}
          state={isLoading ? 'loading' : 'initial'}
        >
          Add
        </UIButton>
      </ModalForm>
    </KeyboardAwareScrollView>
  );
};

export default ColumnForm;
