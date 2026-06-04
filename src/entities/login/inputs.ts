import * as yup from 'yup';

export const enum LoginInputs {
  email = 'email',
  password = 'password',
}

export const enum RegisterInputs {
  name = 'name',
  email = 'email',
  password = 'password',
  confirmPassword = 'confirm-password',
}

export const emailSchema = yup
  .string()
  .email('Enter correct e-mail')
  .required('Email is required');

export const passwordSchema = yup
  .string()
  .min(5, 'Password field must be at least 5 characters')
  .max(20, 'Password is too large')
  .required('Password is required');
