import { LoginInputs } from '../model';
import { AppRoutes } from '@shared/constants';
import { Spacer, UIButton, UILink, UIText, UIView } from '@shared/ui';
import { FormInput } from '@shared/ui/Form';
import { useLoginForm } from '../model';
import { styles } from './LoginForm.styles';
import { COLORS } from '@shared/styles';

export default function LoginForm() {
  const { control, onLogin, isDirty, isValid, loading, errorMess } =
    useLoginForm();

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
          autoCapitalize: 'none',
          autoCorrect: false,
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
          autoCapitalize: 'none',
          autoCorrect: false,
        }}
      />

      <Spacer size={42} />

      {!!errorMess && (
        <>
          <UIText
            variant={'body2Regular'}
            textAlign={'center'}
            style={{ color: COLORS.additional.error }}
          >
            {errorMess}
          </UIText>
          <Spacer size={12} />
        </>
      )}

      <UIButton
        onPress={onLogin}
        disabled={isDirty && !isValid}
        state={loading ? 'loading' : 'initial'}
      >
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
