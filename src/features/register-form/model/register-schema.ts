import { emailSchema, passwordSchema, RegisterInputs } from '@entities/login';
import * as yup from 'yup';

export const registerSchema = yup.object().shape({
  [RegisterInputs.name]: yup.string().trim().required('Name is required'),
  [RegisterInputs.email]: emailSchema,
  [RegisterInputs.password]: passwordSchema,
  [RegisterInputs.confirmPassword]: yup
    .string()
    .oneOf([yup.ref(RegisterInputs.password)], 'Passwords must match')
    .required('Confirm Password'),
});
