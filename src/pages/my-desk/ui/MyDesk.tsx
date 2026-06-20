import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '@shared/constants';
import { View } from 'react-native';

export default function MyDesk() {
  const navigation = useNavigation();
  return (
    <View>
      <Button
        onPress={() =>
          navigation.navigate(AppRoutes.Details, {
            screen: AppRoutes.ColumnDetails,
            params: {
              number: 1,
            },
          })
        }
      >
        press details
      </Button>
    </View>
  );
}
