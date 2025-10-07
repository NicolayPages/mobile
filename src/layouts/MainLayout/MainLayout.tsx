import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FC } from 'react';
import { StatusBar, View } from 'react-native';
import { CustomTabBar } from '../../components/CustomTabBar';
import { AnalyticsStack } from '../../stacks/AnalyticsStack';
import { ChatsStack } from '../../stacks/ChatsStack';
import { HistoryStack } from '../../stacks/HistoryStack';
import { HomeStack } from '../../stacks/HomeStack';
import { PaymentsStack } from '../../stacks/PaymentsStack';
import { Notifications } from '../../stacks/screens';
import { RootTabParamList } from '../../types/navigation';
import { baseTheme } from '../../ui/theme';
import { styles } from './styles';
import { routes } from '../../constants/routes';

const Tab = createBottomTabNavigator<RootTabParamList>();

const { screens, stacks } = routes.main;

export const MainLayout: FC = () => {
  return (
    <>
      <StatusBar
        backgroundColor={baseTheme.bg.primary}
        barStyle="light-content"
      />
      <View style={styles.wrapper}>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: { display: 'none' },
          }}
          tabBar={props => <CustomTabBar {...props} />}
        >
          <Tab.Screen name={stacks.home.name} component={HomeStack} />
          <Tab.Screen name={stacks.payments.name} component={PaymentsStack} />
          <Tab.Screen name={stacks.history.name} component={HistoryStack} />
          <Tab.Screen name={stacks.analytics.name} component={AnalyticsStack} />
          <Tab.Screen name={stacks.chats.name} component={ChatsStack} />
          <Tab.Screen
            name={screens.notifications.name}
            component={Notifications}
          />
        </Tab.Navigator>
      </View>
    </>
  );
};
