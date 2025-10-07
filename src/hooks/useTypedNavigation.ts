import { useNavigation } from '@react-navigation/native';
import { RootTabParamList } from '../types/navigation';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

export const useTypedNavigation = () => {
  return useNavigation<BottomTabNavigationProp<RootTabParamList>>();
};
