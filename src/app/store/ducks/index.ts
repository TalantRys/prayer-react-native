import { combineReducers } from '@reduxjs/toolkit';

import { auth } from '@entities/auth';
import { baseApi } from '@shared/api';

export default combineReducers({
  auth,
  [baseApi.reducerPath]: baseApi.reducer,
});
