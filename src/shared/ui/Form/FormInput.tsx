import React from 'react';
import { Controller, ControllerProps, FieldValues } from 'react-hook-form';
import UIInput, { UIInputProps } from '../UIInput';

interface FormInputProps<TFieldValues extends FieldValues> {
  inputProps?: UIInputProps;
  control: ControllerProps<TFieldValues>['control'];
  name: ControllerProps<TFieldValues>['name'];
}

function FormInput<TFieldValues extends FieldValues>({
  control,
  name,
  inputProps,
}: FormInputProps<TFieldValues>) {
  return (
    <Controller
      control={control}
      name={name}
      disabled={inputProps?.disabled}
      render={({ field, fieldState: { error, invalid, isDirty } }) => (
        <UIInput
          {...field}
          {...inputProps}
          onChangeText={field.onChange}
          status={!isDirty ? undefined : invalid ? 'error' : 'success'}
          error={error?.message}
        />
      )}
    />
  );
}

export default FormInput;
