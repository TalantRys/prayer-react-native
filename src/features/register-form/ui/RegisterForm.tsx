import { AppRoutes } from '@shared/constants';
import { Spacer, UIButton, UILink, UIText, UIView } from '@shared/ui';
import { FormInput } from '@shared/ui/Form';
import { RegisterInputs, useRegisterForm } from '../model';
import { styles } from './RegisterForm.styles';

export default function RegisterForm() {
  const { control, onRegister, isDirty, isValid, loading } = useRegisterForm();

  return (
    <UIView style={styles.form}>
      <UIText variant={'title1Bold'}>Registration</UIText>
      <Spacer size={28} />

      <FormInput
        control={control}
        name={RegisterInputs.name}
        inputProps={{
          label: 'Name',
          placeholder: 'Enter your first name',
        }}
      />
      <Spacer size={28} />

      <FormInput
        control={control}
        name={RegisterInputs.email}
        inputProps={{
          label: 'Email',
          placeholder: 'Enter your e-mail',
          keyboardType: 'email-address',
          autoCapitalize: 'none',
          autoCorrect: false,
        }}
      />

      <Spacer size={28} />

      <FormInput
        control={control}
        name={RegisterInputs.password}
        inputProps={{
          label: 'Password',
          placeholder: 'Enter your password',
          isPassword: true,
          autoCapitalize: 'none',
          autoCorrect: false,
        }}
      />

      <Spacer size={28} />

      <FormInput
        control={control}
        name={RegisterInputs.confirmPassword}
        inputProps={{
          label: 'Confirm password',
          placeholder: 'Enter your password again',
          isPassword: true,
          autoCapitalize: 'none',
          autoCorrect: false,
        }}
      />
      <Spacer size={42} />

      <UIButton
        onPress={onRegister}
        disabled={isDirty && !isValid}
        state={loading ? 'loading' : 'initial'}
      >
        Register
      </UIButton>
      <Spacer size={12} />

      <UIText variant={'body2Regular'} color={700} textAlign={'center'}>
        Already have an account?{' '}
        <UILink screen={AppRoutes.Login}>Log in</UILink>
      </UIText>
    </UIView>
  );
}
