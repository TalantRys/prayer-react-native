import { SignInProvider } from '@app/model';
import { Navigation } from '@app/routes';
import { persistor, store } from '@app/store';
import { DefaultTheme, Theme } from '@react-navigation/native';
import { COLORS } from '@shared/styles';
import { UILoader } from '@shared/ui';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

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

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={'dark-content'} />
      <Provider store={store}>
        <PersistGate
          loading={<UILoader dark size={'large'} />}
          persistor={persistor}
        >
          <SignInProvider>
            <Navigation theme={MyTheme} />
          </SignInProvider>
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
}

export default App;
