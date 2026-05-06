import { Button, Text } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '@shared/constants';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LogIn() {
  const navigation = useNavigation();
  return (
    <SafeAreaView>
      <Text>LogIn</Text>
      <Button onPress={() => navigation.navigate(AppRoutes.Registration)}>
        Registration
      </Button>
    </SafeAreaView>
  );
}
