import { SignInProvider } from '@app/model';
import { Navigation } from '@app/routes';
import { persistor, store } from '@app/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DefaultTheme, Theme } from '@react-navigation/native';
import { useNetworkActivityDevTools } from '@rozenite/network-activity-plugin';
import {
  createAsyncStorageAdapter,
  useRozeniteStoragePlugin,
} from '@rozenite/storage-plugin';
import { COLORS } from '@shared/styles';
import { UILoader } from '@shared/ui';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { useReactNavigationDevTools } from '@rozenite/react-navigation-plugin';
import { useRef } from 'react';

const MyTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.card.orange,
    background: COLORS.bgColor,
    card: COLORS.primary[200],
    text: COLORS.primary[800],
  },
};

const storages = [
  createAsyncStorageAdapter({
    storage: AsyncStorage,
  }),
];

function App() {
  const navigationRef = useRef(null);

  // Enable React Navigation DevTools in development
  useReactNavigationDevTools({ ref: navigationRef });
  // Enable Network Activity DevTools in development
  useNetworkActivityDevTools();
  // Enable Storage DevTools in development
  useRozeniteStoragePlugin({ storages });

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={'dark-content'} />
      <Provider store={store}>
        <PersistGate
          loading={<UILoader dark size={'large'} />}
          persistor={persistor}
        >
          <SignInProvider>
            <Navigation ref={navigationRef} theme={MyTheme} />
          </SignInProvider>
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
}

export default App;
