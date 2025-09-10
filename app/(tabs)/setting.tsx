import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

// Components
import LayoutScreen from '@/components/LayoutScreen';
import Avatar from '@/components/Avatar';
import TextCustom from '@/components/Text';
import { ChevronRightIcon } from '@/components/icons/ChevronRightIcon';
import { SubHeader } from '@/components';

// Stores
import { useAuthStore } from '@/stores';

// Constants
import { ROUTES } from '@/constants';

// Themes
import { colors } from '@/themes';

const SettingScreen = () => {
  const { user, clearAuth } = useAuthStore();

  const onPressItem = (key: string) => {
    switch (key) {
      case 'password':
        router.push(ROUTES.CHANGE_PASSWORD);
        break;
      case 'touch':
        router.push(ROUTES.CHANGE_BIOMETRIC);
        break;
      case 'push':
        router.push(ROUTES.CHANGE_PUSH_NOTIFICATION);
        break;
      case 'app':
        router.push(ROUTES.APP_INFO);
        break;
      case 'logout':
        clearAuth();
        router.push(ROUTES.LOGIN);
        break;
      default:
        break;
    }
  };

  const handleBack = () => router.back();

  return (
    <LayoutScreen accessibilityLabel="Setting screen" scrollable={false}>
      <View style={styles.header}>
        <SubHeader
          title="Setting"
          onBackPress={handleBack}
          style={styles.subHeader}
          titleColor={colors.light}
        />
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatarWrap}>
          <Avatar size={96} avatarUrl={user?.avatar} />
        </View>

        <TextCustom
          fontFamily="semiBold"
          size="lg"
          color={colors.primary}
          style={styles.name}>
          {user?.name || 'User'}
        </TextCustom>
      </View>

      <View style={styles.panel}>
        <TouchableOpacity
          style={[styles.item, styles.borderStyle]}
          onPress={() => onPressItem('password')}>
          <TextCustom fontFamily="medium" size="md">
            Password
          </TextCustom>
          <ChevronRightIcon width={16} height={16} color={colors.text.label} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.item, styles.borderStyle]}
          onPress={() => onPressItem('touch')}>
          <TextCustom fontFamily="medium" size="md">
            Touch ID
          </TextCustom>
          <ChevronRightIcon width={16} height={16} color={colors.text.label} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.item, styles.borderStyle]}
          onPress={() => onPressItem('push')}>
          <TextCustom fontFamily="medium" size="md">
            Push notification
          </TextCustom>
          <ChevronRightIcon width={16} height={16} color={colors.text.label} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.item, styles.borderStyle]}
          onPress={() => onPressItem('app')}>
          <TextCustom fontFamily="medium" size="md">
            App information
          </TextCustom>
          <ChevronRightIcon width={16} height={16} color={colors.text.label} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.item}
          onPress={() => onPressItem('logout')}>
          <TextCustom fontFamily="medium" size="md" style={styles.logoutText}>
            Logout
          </TextCustom>
        </TouchableOpacity>
      </View>
    </LayoutScreen>
  );
};

export default SettingScreen;

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
    paddingBottom: 40,
    paddingTop: 28,
  },

  headerTitle: {
    marginLeft: 12,
    fontSize: 20,
  },
  subHeader: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },

  profileCard: {
    backgroundColor: colors.light,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: -15,
  },
  avatarWrap: {
    marginTop: -40,
    alignItems: 'center',
    justifyContent: 'center',
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: colors.light,
    alignSelf: 'center',
    overflow: 'hidden',
    borderWidth: 6,
    borderColor: colors.light,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  name: {
    marginTop: 12,
  },
  panel: {
    backgroundColor: colors.light,
    marginHorizontal: 12,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  item: {
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderBottomColor: colors.divider,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  borderStyle: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  logoutText: {
    color: colors.primary,
  },
});
