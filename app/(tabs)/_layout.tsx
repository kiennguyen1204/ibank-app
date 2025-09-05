import { Tabs } from 'expo-router';

// Components
import { BottomTab } from '@/components';

const TabLayout = () => {
  return (
    <Tabs
      tabBar={props => <BottomTab {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Message',
        }}
      />
      <Tabs.Screen
        name="setting"
        options={{
          title: 'Setting',
        }}
      />
      <Tabs.Screen
        name="transfer"
        options={{
          tabBarButton: () => null,
        }}
      />
      <Tabs.Screen
        name="confirm-transfer"
        options={{
          tabBarButton: () => null,
        }}
      />
    </Tabs>
  );
};

export default TabLayout;
