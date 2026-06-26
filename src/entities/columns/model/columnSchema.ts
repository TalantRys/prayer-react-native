import { ColumnsDto } from '@shared/api';
import * as yup from 'yup';

export const enum ColumnInputs {
  title = 'title',
  description = 'description',
}
export const columnSchema: yup.ObjectSchema<Omit<ColumnsDto, 'description'>> =
  yup.object().shape({
    [ColumnInputs.title]: yup.string().trim().required('Title is required'),
  });

export type ColumnFormValues = yup.InferType<typeof columnSchema>;
