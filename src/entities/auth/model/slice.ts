import { createSlice } from '@reduxjs/toolkit';
import { AuthType } from './types';
import { loginUser, registerUser } from './thunks';

const initialState: AuthType = {
  loading: false,
  userInfo: {}, // for user object
  userToken: null, // for storing the JWT
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: state => {
      state.loading = false;
      state.userInfo = {};
      state.userToken = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(registerUser.pending, state => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.userInfo = payload;
        state.userToken = payload.token;
      })
      .addCase(registerUser.rejected, state => {
        state.loading = false;
      })
      .addCase(loginUser.pending, state => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.userInfo = payload;
        state.userToken = payload.token;
      })
      .addCase(loginUser.rejected, state => {
        state.loading = false;
      });
  },
});

export const authActions = authSlice.actions;
export default authSlice.reducer;
