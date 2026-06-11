import { loginUser, selectAuth } from '@entities/auth';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAppDispatch, useAppSelector } from '@shared/store';
import { useForm } from 'react-hook-form';
import { LoginInputs, loginSchema } from './loginSchema';
import { LoginFormValues } from './LoginFormValues';
import { useState } from 'react';

export const useLoginForm = () => {
  const { loading } = useAppSelector(selectAuth);
  const [errorMess, setErrorMess] = useState('');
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
    setErrorMess('');
    dispatch(loginUser(data)).then(({ payload }) => {
      if (payload.error) setErrorMess(payload.error);
    });
  });

  return { control, onLogin, isDirty, isValid, loading, errorMess };
};
