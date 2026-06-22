import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '@shared/constants';
import { EmptyData, Sketch } from '@shared/ui';
import { View } from 'react-native';

export default function MyDesk() {
  const navigation = useNavigation();
  return (
    <View>
      <EmptyData Icon={Sketch} text={"You haven't created any column."} />
    </View>
  );
}
