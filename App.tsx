// App.tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { NavigationContainer } from '@react-navigation/native';

import { CustomTabBar } from './src/components/CustomTabBar';
import { HomeStack } from './src/stacks/HomeStack';
import { RootTabParamList } from './src/types/navigation';
import { Notifications } from './src/stacks/screens';
import { PaymentsStack } from './src/stacks/PaymentsStack';
import { HistoryStack } from './src/stacks/HistoryStack';
import { AnalyticsStack } from './src/stacks/AnalyticsStack';
import { ChatsStack } from './src/stacks/ChatsStack';

const RootStack = createStackNavigator();
const Tab = createBottomTabNavigator<RootTabParamList>();

export const routes = {
  main: {
    id: '1',
    name: 'MainLayout',
    stacks: {
      home: { id: '1.1', name: 'Home' },
      payments: { id: '1.2', name: 'Payments' },
      history: { id: '1.3', name: 'History' },
      analytics: { id: '1.4', name: 'Analytics' },
      chats: { id: '1.5', name: 'Chats' },
    },
    screens: {
      Notifications: { id: '1.1.1', name: 'Notifications' },
    },
  },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Payments" component={PaymentsStack} />
      <Tab.Screen name="History" component={HistoryStack} />
      <Tab.Screen name="Analytics" component={AnalyticsStack} />
      <Tab.Screen name="Chats" component={ChatsStack} />
      <Tab.Screen name="Notifications" component={Notifications} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          <RootStack.Screen name="MainTabs" component={MainTabs} />
        </RootStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
