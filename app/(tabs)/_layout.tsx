import { Tabs, useRouter } from 'expo-router';
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';

import { NOTIFICATION_ACTION_KEYS } from '@/constants';

// Utils
import {
  registerForPushNotificationsAsync,
  setupNotificationHandler,
} from '@/utils';

// Components
import { BottomTab } from '@/components';

const TabLayout = () => {
  const router = useRouter();

  useEffect(() => {
    registerForPushNotificationsAsync();
    setupNotificationHandler();

    const subscription = Notifications.addNotificationResponseReceivedListener(
      response => {
        const { actionType, actionData } =
          response.notification.request.content.data;
        if (actionType === NOTIFICATION_ACTION_KEYS.HANDLE_DEEPLINKING) {
          const url = (actionData as unknown as any).url;
          router.push(url);
        }
      },
    );

    return () => subscription.remove();
  }, []);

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
