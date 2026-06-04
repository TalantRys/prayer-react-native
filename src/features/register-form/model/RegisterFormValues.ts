import { InferType } from 'yup';
import { registerSchema } from './register-schema';

export type RegisterFormValues = InferType<typeof registerSchema>;
