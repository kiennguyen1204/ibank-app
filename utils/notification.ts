import { isDevice } from 'expo-device';
import { openSettings } from 'expo-linking';
import * as Notifications from 'expo-notifications';
import {
  AndroidImportance,
  getPermissionsAsync,
  requestPermissionsAsync,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from 'expo-notifications';
import { Alert, Platform } from 'react-native';

export const registerForPushNotificationsAsync = async () => {
  if (Platform.OS === 'android') {
    await requestPermissionsAsync();
    await setNotificationChannelAsync('myNotificationChannel', {
      name: 'A channel is needed for the permissions prompt to appear',
      importance: AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    });
  }

  if (!isDevice) return;

  const { status: existingStatus } = await getPermissionsAsync();
  if (existingStatus !== 'granted') {
    await requestPermissionsAsync();
  }
};

export const setupNotificationHandler = () => {
  setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldShowAlert: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
};

export async function scheduleNotification(
  title: string,
  body: string,
  actionType: string,
  actionData?: any,
) {
  await scheduleNotificationAsync({
    content: {
      title,
      body,
      data: {
        actionType,
        actionData,
      },
    },
    trigger: null,
  });
}

export const checkAndRequestNotificationPermission = async () => {
  const { status } = await getPermissionsAsync();

  if (status !== 'granted') {
    return new Promise(resolve => {
      Alert.alert(
        'You have not granted permission to receive notifications',
        'Please go to Settings to re-enable permissions.',
        [
          { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
          {
            text: 'Open Settings',
            onPress: () => {
              openSettings();
              resolve(false);
            },
          },
        ],
      );
    });
  }

  return true;
};
