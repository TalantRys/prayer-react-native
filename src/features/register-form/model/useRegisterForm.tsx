import { RegisterInputs } from './register-schema';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { registerSchema } from './register-schema';
import { RegisterFormValues } from './RegisterFormValues';

export const useRegisterForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<RegisterFormValues>({
    mode: 'onChange',
    defaultValues: {
      [RegisterInputs.email]: '',
      [RegisterInputs.password]: '',
    },
    resolver: yupResolver(registerSchema),
  });

  const onRegister = handleSubmit(async e => console.log(e));

  return { control, onRegister, isDirty, isValid };
};
