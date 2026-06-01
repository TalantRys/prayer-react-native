import { AppRoutes } from '@shared/constants';
import { Spacer, UIButton, UIInput, UILink, UIText, UIView } from '@shared/ui';
import { styles } from './LoginForm.styles';

export default function LoginForm() {
  return (
    <UIView style={styles.form}>
      <UIText variant={'title1Bold'}>Log in</UIText>
      <Spacer size={28} />

      <UIInput label={'Email'} placeholder={'Enter your e-mail'} />
      <Spacer size={28} />

      <UIInput
        label={'Password'}
        placeholder={'Enter your password'}
        isPassword={true}
      />
      <Spacer size={42} />

      <UIButton disabled>Confirm</UIButton>
      <Spacer size={12} />

      <UIText variant={'body2Regular'} color={700} textAlign={'center'}>
        Don't have an account?{' '}
        <UILink screen={AppRoutes.Registration}>Sign up</UILink>
      </UIText>
    </UIView>
  );
}
