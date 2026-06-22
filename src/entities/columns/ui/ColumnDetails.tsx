import { Button } from '@react-navigation/elements';
import {
  StackActions,
  StaticScreenProps,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import { AppRoutes } from '@shared/constants';
import { useCallback } from 'react';
import { View } from 'react-native';

type ColumnDetailsProps = StaticScreenProps<{
  number: number;
}>;
export default function ColumnDetails({ route }: ColumnDetailsProps) {
  const navigation = useNavigation();
  const num = route.params.number;

  useFocusEffect(
    useCallback(() => {
      navigation.setOptions({ title: route.params.number.toString() });
    }, [navigation, route.params.number]),
  );
  return (
    <View>
      <Button
        onPress={() =>
          navigation.dispatch(
            StackActions.push(AppRoutes.Details, {
              screen: AppRoutes.ColumnDetails,
              params: {
                number: num + 1,
              },
            }),
          )
        }
      >
        {`press ${num + 1}`}
      </Button>
    </View>
  );
}
