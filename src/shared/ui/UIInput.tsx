import { COLORS, TYPOGRAPHY } from '@shared/styles';
import React, { memo, ReactNode, useMemo, useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Check, EyeClosed, EyeOpen } from './icons';
import UIText from './UIText';

type RightIconProps = {
  isPassword?: boolean;
  status?: UIInputProps['status'];
  isEmpty?: boolean;
  disabled?: boolean;
};

export interface UIInputProps extends TextInputProps {
  label?: string;
  status?: 'error' | 'success';
  error?: string;
  isPassword?: boolean;
  disabled?: boolean;
  fieldStyle?: ViewStyle;
  renderRightIcon?: (props: RightIconProps) => ReactNode;
}

export default function UIInput({
  label,
  status,
  error,
  isPassword,
  placeholder,
  disabled: isDisabled = false,
  style,
  fieldStyle,
  renderRightIcon,
  onChangeText,
  value,
  ...props
}: UIInputProps) {
  const [secure, setSecure] = useState(true);
  const [isEmpty, setIsEmpty] = useState(value ? !value.trim() : true);

  const handleChangeText = (text: string) => {
    setIsEmpty(text === '');
    onChangeText?.(text);
  };

  const statusStyle = useMemo(() => {
    if (isDisabled) {
      return styles.disabled;
    } else if (status === 'error' || status === 'success') {
      return styles[status];
    } else if (isEmpty) {
      return styles.empty;
    }

    return null;
  }, [status, isEmpty, isDisabled]);

  const PasswordIcon = memo(secure ? EyeClosed : EyeOpen);

  return (
    <View style={styles.container}>
      {label && (
        <UIText variant={'headline4Semibold'} color={700}>
          {label}
        </UIText>
      )}

      <View
        style={[
          styles.field,
          statusStyle && { borderColor: statusStyle.borderColor },
          fieldStyle,
        ]}
      >
        <TextInput
          {...props}
          placeholder={placeholder}
          placeholderTextColor={COLORS.primary[600]}
          underlineColorAndroid="transparent"
          selectionColor={COLORS.cursorColor}
          inlineImagePadding={0}
          style={[
            styles.input,
            statusStyle && { color: statusStyle.color },
            style,
          ]}
          secureTextEntry={isPassword && secure}
          editable={!isDisabled}
          value={value}
          onChangeText={handleChangeText}
        />

        {isPassword && status !== 'success' && (
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            <PasswordIcon
              width={20}
              height={20}
              color={statusStyle ? statusStyle.color : styles.input.color}
            />
          </TouchableOpacity>
        )}

        {status === 'success' && (
          <Check width={20} height={20} color={COLORS.additional.success} />
        )}

        {renderRightIcon?.({
          isPassword,
          status,
          isEmpty,
          disabled: isDisabled,
        })}
      </View>
      {error && (
        <UIText variant={'body4Regular'} style={styles.errorMessage}>
          {error}
        </UIText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderBottomWidth: 1,
    borderColor: COLORS.primary[800],
  },
  input: {
    ...TYPOGRAPHY.body2Regular,
    flex: 1,
    color: COLORS.primary[800],
    paddingVertical: 12,
    paddingHorizontal: 0,
  },
  empty: {
    color: COLORS.primary[600],
    borderColor: COLORS.primary[600],
  },
  disabled: {
    color: COLORS.primary[500],
    borderColor: COLORS.primary[500],
  },
  success: {
    color: COLORS.additional.success,
    borderColor: COLORS.additional.success,
  },
  error: {
    color: COLORS.additional.error,
    borderColor: COLORS.additional.error,
  },
  errorMessage: {
    color: COLORS.additional.error,
    marginTop: 2,
    paddingVertical: 4,
  },
});
