import { registerUser, selectAuth } from '@entities/auth';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAppDispatch, useAppSelector } from '@shared/store';
import { useForm } from 'react-hook-form';
import { RegisterInputs, registerSchema } from './registerSchema';
import { RegisterFormValues } from './RegisterFormValues';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '@shared/constants';

export const useRegisterForm = () => {
  const { loading } = useAppSelector(selectAuth);
  const dispatch = useAppDispatch();
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<RegisterFormValues>({
    mode: 'onChange',
    defaultValues: {
      [RegisterInputs.name]: '',
      [RegisterInputs.email]: '',
      [RegisterInputs.password]: '',
      [RegisterInputs.confirmPassword]: '',
    },
    resolver: yupResolver(registerSchema),
  });

  const onRegister = handleSubmit(async data => {
    dispatch(registerUser(data)).then(() =>
      navigation.navigate(AppRoutes.RegisterSuccess),
    );
  });

  return { control, onRegister, isDirty, isValid, loading };
};
