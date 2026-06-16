import { InferType } from 'yup';
import { registerSchema } from './registerSchema';

export type RegisterFormValues = InferType<typeof registerSchema>;
