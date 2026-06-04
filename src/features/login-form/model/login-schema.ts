import { emailSchema, LoginInputs, passwordSchema } from '@entities/login';
import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  [LoginInputs.email]: emailSchema,
  [LoginInputs.password]: passwordSchema,
});
