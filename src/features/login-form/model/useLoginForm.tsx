import { LoginInputs } from '@entities/login';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { loginSchema } from './login-schema';
import { LoginFormValues } from './LoginFormValues';

export const useLoginForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<LoginFormValues>({
    mode: 'onChange',
    defaultValues: {
      [LoginInputs.email]: '',
      [LoginInputs.password]: '',
    },
    resolver: yupResolver(loginSchema),
  });

  const onLogin = handleSubmit(async e => console.log(e));

  return { control, onLogin, isDirty, isValid };
};
