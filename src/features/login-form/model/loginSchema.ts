import * as yup from 'yup';

export const enum LoginInputs {
  email = 'email',
  password = 'password',
}

export const loginSchema = yup.object().shape({
  [LoginInputs.email]: yup
    .string()
    .email('Enter correct e-mail')
    .required('Email is required'),
  [LoginInputs.password]: yup
    .string()
    .min(5, 'Password field must be at least 5 characters')
    .max(20, 'Password is too large')
    .required('Password is required'),
});
