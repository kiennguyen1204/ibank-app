import { Tabs } from 'expo-router';

// Components
import BottomTab from '@/components/BottomTab';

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
    </Tabs>
  );
};

export default TabLayout;
