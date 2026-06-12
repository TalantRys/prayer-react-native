import * as yup from 'yup';

export const enum RegisterInputs {
  name = 'name',
  email = 'email',
  password = 'password',
  confirmPassword = 'confirm-password',
}

export const registerSchema = yup.object().shape({
  [RegisterInputs.name]: yup.string().trim().required('Name is required'),
  [RegisterInputs.email]: yup
    .string()
    .email('Enter correct e-mail')
    .required('Email is required'),
  [RegisterInputs.password]: yup
    .string()
    .min(5, 'Password field must be at least 5 characters')
    .max(20, 'Password is too large')
    .required('Password is required'),
  [RegisterInputs.confirmPassword]: yup
    .string()
    .oneOf([yup.ref(RegisterInputs.password)], 'Passwords must match')
    .required('Confirm Password'),
});
