import { useForm } from 'react-hook-form';
import { LoginFormValues } from './LoginFormValues';
import { LoginInputs } from '@shared/constants';

export const useLoginForm = () => {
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

  const onLogin = handleSubmit(async e => console.log(e));

  return { control, onLogin, isDirty, isValid };
};
