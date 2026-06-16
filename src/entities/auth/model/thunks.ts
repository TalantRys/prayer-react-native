import { client } from '@shared/api';
import { createAppAsyncThunk } from '@shared/store';
import { AuthSignInDto, AuthSignUpDto } from './types';

type NewUser = AuthSignUpDto;
type User = AuthSignInDto;

export const registerUser = createAppAsyncThunk(
  'auth/register',
  async ({ name, email, password }: NewUser, thunkAPI) => {
    try {
      const response = await client.post('/auth/sign-up', {
        email,
        name,
        password,
      });

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const loginUser = createAppAsyncThunk(
  'auth/login',
  async ({ email, password }: User, thunkAPI) => {
    try {
      const response = await client.post('/auth/sign-in', {
        email,
        password,
      });

      if (response.data.token === undefined) {
        return thunkAPI.rejectWithValue({ error: 'Cound not find an account' });
      }
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);
