import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { useAddNewColumnMutation } from '../api';
import { ColumnFormValues, ColumnInputs, columnSchema } from './columnSchema';

export const useColumnForm = () => {
  const navigation = useNavigation();
  let [addNewColumn, { isLoading, isSuccess }] = useAddNewColumnMutation();

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
  } = useForm<ColumnFormValues>({
    mode: 'onChange',
    defaultValues: {
      [ColumnInputs.title]: '',
    },
    resolver: yupResolver(columnSchema),
  });

  const onAddColumn = handleSubmit(async data => {
    console.log(data);
    try {
       await addNewColumn({
        ...data,
        description: '',
      }).unwrap();

    } catch (error) {
      console.log(error);
    }
  });

  return { control, onAddColumn, isDirty, isValid, isLoading, isSuccess };
};
