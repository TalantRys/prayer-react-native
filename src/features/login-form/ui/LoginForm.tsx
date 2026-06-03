import { AppRoutes, LoginInputs } from '@shared/constants';
import { Spacer, UIButton, UILink, UIText, UIView } from '@shared/ui';
import { FormInput } from '@shared/ui/Form';
import { SubmitHandler, useForm } from 'react-hook-form';
import { styles } from './LoginForm.styles';

type LoginFormValues = {
  [LoginInputs.email]: string;
  [LoginInputs.password]: string;
};

export default function LoginForm() {
  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<LoginFormValues>({
    defaultValues: {
      [LoginInputs.email]: '',
      [LoginInputs.password]: '',
    },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = e => console.log(e);

  return (
    <UIView style={styles.form}>
      <UIText variant={'title1Bold'}>Log in</UIText>
      <Spacer size={28} />

      <FormInput
        control={control}
        name={LoginInputs.email}
        rules={{
          required: 'Enter correct e-mail',
        }}
        inputProps={{
          label: 'Email',
          placeholder: 'Enter your e-mail',
        }}
      />

      <Spacer size={28} />

      <FormInput
        control={control}
        name={LoginInputs.password}
        rules={{
          required: 'Password required',
          minLength: { value: 6, message: '6 min' },
        }}
        inputProps={{
          label: 'Password',
          placeholder: 'Enter your password',
          isPassword: true,
        }}
      />

      <Spacer size={42} />

      <UIButton onPress={handleSubmit(onSubmit)} disabled={isDirty && !isValid}>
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
