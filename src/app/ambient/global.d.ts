import { Action, ThunkAction } from '@reduxjs/toolkit';
import { StaticParamList } from '@react-navigation/native';
import type { RootStackType } from '../routes';
import { store } from '../store';

declare global {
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

  /*
   * Navigation route
   */
  type RootStackParamList = StaticParamList<RootStackType>;

  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

/*
 * Navigation route
 */
declare module '@react-navigation/core' {
  interface RootNavigator extends RootStackType {}
}
