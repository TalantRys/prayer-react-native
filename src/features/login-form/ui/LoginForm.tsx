import { LoginInputs } from '@entities/login';
import { AppRoutes } from '@shared/constants';
import { Spacer, UIButton, UILink, UIText, UIView } from '@shared/ui';
import { FormInput } from '@shared/ui/Form';
import { useLoginForm } from '../model';
import { styles } from './LoginForm.styles';

export default function LoginForm() {
  const { control, onLogin, isDirty, isValid } = useLoginForm();

  return (
    <UIView style={styles.form}>
      <UIText variant={'title1Bold'}>Log in</UIText>
      <Spacer size={28} />

      <FormInput
        control={control}
        name={LoginInputs.email}
        inputProps={{
          label: 'Email',
          placeholder: 'Enter your e-mail',
          keyboardType: 'email-address',
        }}
      />

      <Spacer size={28} />

      <FormInput
        control={control}
        name={LoginInputs.password}
        inputProps={{
          label: 'Password',
          placeholder: 'Enter your password',
          isPassword: true,
        }}
      />

      <Spacer size={42} />

      <UIButton onPress={onLogin} disabled={isDirty && !isValid}>
        Confirm
      </UIButton>
      <Spacer size={12} />

      <UIText variant={'body2Regular'} color={700} textAlign={'center'}>
        Don't have an account?{' '}
        <UILink screen={AppRoutes.Registration}>Sign up</UILink>
      </UIText>
    </UIView>
  );
}
