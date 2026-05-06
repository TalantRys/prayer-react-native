import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Navigation } from '@app/routes';
import { DefaultTheme, Theme } from '@react-navigation/native';
import { COLORS } from '@shared/styles';

const MyTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.additional.error,
    background: COLORS.bgColor,
    card: COLORS.primary[200],
    text: COLORS.primary[800],
  },
};

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={'dark-content'} />
      <Navigation theme={MyTheme} />
    </SafeAreaProvider>
  );
}

export default App;
