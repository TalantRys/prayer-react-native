import { InferType } from 'yup';
import { loginSchema } from './loginSchema';

export type LoginFormValues = InferType<typeof loginSchema>;
