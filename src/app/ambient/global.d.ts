import { Action, ThunkAction } from '@reduxjs/toolkit';
import type { RootStackParamList } from '../routes';
import { store } from '../store';

declare global {
  /*
   * Navigation route
   */
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }

  /*
   * RTK global type
   */

  // Infer the type of `store`
  type AppStore = typeof store;
  type RootState = ReturnType<AppStore['getState']>;
  // Infer the `AppDispatch` type from the store itself
  type AppDispatch = AppStore['dispatch'];
  // Define a reusable type describing thunk functions
  type AppThunk<ThunkReturnType = void> = ThunkAction<
    ThunkReturnType,
    RootState,
    unknown,
    Action
  >;
}
