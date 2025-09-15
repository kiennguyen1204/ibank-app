import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import * as notificationUtils from '..';

jest.mock('expo-device');
jest.mock('expo-notifications');
jest.mock('expo-linking');
jest.mock('react-native', () => ({
  Platform: {
    OS: 'ios',
  },
  Alert: {
    alert: jest.fn(),
  },
  Dimensions: {
    get: jest.fn().mockReturnValue({
      width: 375,
      height: 667,
      scale: 2,
      fontScale: 1,
    }),
  },
}));

describe('Notification Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (Platform.OS as any) = 'ios'; // Reset to default
  });

  describe('registerForPushNotificationsAsync', () => {
    it('should set up Android channel when on Android', async () => {
      (Platform.OS as any) = 'android';
      (Device.isDevice as any).mockReturnValue(true);
      (Notifications.getPermissionsAsync as any).mockResolvedValue({
        status: 'granted',
      });

      await notificationUtils.registerForPushNotificationsAsync();

      expect(Notifications.setNotificationChannelAsync).toHaveBeenCalledWith(
        'myNotificationChannel',
        expect.objectContaining({
          name: 'A channel is needed for the permissions prompt to appear',
          importance: Notifications.AndroidImportance.MAX,
        }),
      );
    });

    it('should request permissions if not granted', async () => {
      (Device.isDevice as any).mockReturnValue(true);
      (Notifications.getPermissionsAsync as any).mockResolvedValue({
        status: 'denied',
      });

      await notificationUtils.registerForPushNotificationsAsync();

      expect(Notifications.requestPermissionsAsync).toHaveBeenCalled();
    });

    it('should not request permissions if already granted', async () => {
      (Device.isDevice as any).mockReturnValue(true);
      (Notifications.getPermissionsAsync as any).mockResolvedValue({
        status: 'granted',
      });

      await notificationUtils.registerForPushNotificationsAsync();

      expect(Notifications.requestPermissionsAsync).not.toHaveBeenCalled();
    });
  });

  describe('setupNotificationHandler', () => {
    it('should set up notification handler with correct configuration', () => {
      notificationUtils.setupNotificationHandler();

      expect(Notifications.setNotificationHandler).toHaveBeenCalledWith({
        handleNotification: expect.any(Function),
      });
    });

    it('should return correct notification handling behavior', async () => {
      notificationUtils.setupNotificationHandler();
      const handler = (Notifications.setNotificationHandler as any).mock
        .calls[0][0];

      const result = await handler.handleNotification();

      expect(result).toEqual({
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowAlert: true,
        shouldShowList: true,
      });
    });
  });

  describe('scheduleNotification', () => {
    it('should schedule notification with correct parameters', async () => {
      const title = 'Test Title';
      const body = 'Test Body';
      const actionType = 'TEST_ACTION';
      const actionData = { id: 123 };

      await notificationUtils.scheduleNotification(
        title,
        body,
        actionType,
        actionData,
      );

      expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledWith({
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
    });
  });

  describe('checkAndRequestNotificationPermission', () => {
    it('should return true if permission is granted', async () => {
      (Notifications.getPermissionsAsync as any).mockResolvedValue({
        status: 'granted',
      });

      const result =
        await notificationUtils.checkAndRequestNotificationPermission();
      expect(result).toBe(true);
    });
  });
});
