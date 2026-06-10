import { Action, configureStore, ThunkAction } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { rozeniteDevToolsEnhancer } from '@rozenite/redux-devtools-plugin';

import reducers from './ducks';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const rootReducer = reducers ?? {};
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  enhancers: getDefaultEnhancers =>
    getDefaultEnhancers().concat(rozeniteDevToolsEnhancer()),
});

export const persistor = persistStore(store);

declare global {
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
