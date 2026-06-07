import { loginUser, selectAuth } from '@entities/auth';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAppDispatch, useAppSelector } from '@shared/store';
import { useForm } from 'react-hook-form';
import { LoginInputs, loginSchema } from './login-schema';
import { LoginFormValues } from './LoginFormValues';

export const useLoginForm = () => {
  const { loading, error } = useAppSelector(selectAuth);
  const dispatch = useAppDispatch();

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

  const onLogin = handleSubmit(async data => {
    dispatch(loginUser(data));
  });

  return { control, onLogin, isDirty, isValid, loading, error };
};
