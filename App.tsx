import { Navigation } from '@app/routes';
import { DefaultTheme, Theme } from '@react-navigation/native';
import { COLORS } from '@shared/styles';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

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
      <GestureHandlerRootView>
        <KeyboardProvider>
          <Navigation theme={MyTheme} />
        </KeyboardProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

export default App;
