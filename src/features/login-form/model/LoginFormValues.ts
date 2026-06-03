import { InferType } from 'yup';
import { loginSchema } from './login-schema';

export type LoginFormValues = InferType<typeof loginSchema>;
