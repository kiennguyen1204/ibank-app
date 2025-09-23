import { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

// Stores
import { useAuthStore } from '@/stores';

// Hooks
import { useGetCardsByUserId } from '@/hooks';

// Constants
import { ERROR_MESSAGES, ROUTES } from '@/constants';

// Themes
import { colors, fontFamilies } from '@/themes';

// Components
import {
  Avatar,
  SubHeader,
  TextCustom,
  ScreenCaptureHandler,
  VirtualCard,
  Button,
} from '@/components';

const TABS = {
  ACCOUNT: 'Account',
  CARD: 'Card',
} as const;

type Tab = (typeof TABS)[keyof typeof TABS];

const TAB_LIST: ReadonlyArray<Tab> = [TABS.ACCOUNT, TABS.CARD];

const AccountAndCard = () => {
  const router = useRouter();
  const { user, userId } = useAuthStore();
  const { data: cards = [] } = useGetCardsByUserId(userId);

  const { cardNumber = '', balance = 0 } = cards[0] || {};
  const { name = '', avatar = '' } = user || {};

  const [activeTab, setActiveTab] = useState<(typeof TABS)[keyof typeof TABS]>(
    TABS.ACCOUNT,
  );

  const handlePressCard = (cardId: string) => {
    router.push(`${ROUTES.CARDS}/${cardId}`);
  };

  const handleBack = () => {
    router.push(ROUTES.HOME);
  };

  return (
    <View style={styles.container}>
      <SubHeader
        title="Account and card"
        onBackPress={handleBack}
        style={styles.subHeader}
        titleColor={colors.dark}
      />

      <View style={styles.tabRow}>
        {TAB_LIST.map(tab => {
          const isActive = activeTab === tab;
          return (
            <Button
              key={tab}
              title={tab}
              variant={isActive ? 'primary' : 'secondary'}
              onPress={() => setActiveTab(tab)}
              style={[styles.tabButton, isActive && styles.tabActive]}
              textStyle={[styles.tabText, isActive && styles.tabTextActive]}
            />
          );
        })}
      </View>

      {activeTab === TABS.ACCOUNT ? (
        <View style={styles.content}>
          <View style={styles.profileSection}>
            <View style={styles.avatarWrap}>
              <Avatar size={100} avatarUrl={avatar} />
            </View>
            <TextCustom style={styles.userName}>{name}</TextCustom>
          </View>

          <View style={styles.accountInfo}>
            <View style={styles.infoRow}>
              <TextCustom size="base" fontFamily="semiBold" color={colors.dark}>
                Account
              </TextCustom>
              <TextCustom size="base" fontFamily="semiBold" color={colors.dark}>
                {cardNumber}
              </TextCustom>
            </View>

            <View style={styles.infoRow}>
              <TextCustom
                size="xs"
                fontFamily="medium"
                color={colors.text.label}>
                Available balance
              </TextCustom>
              <TextCustom
                size="xs"
                fontFamily="semiBold"
                color={colors.primary}>
                ${balance}
              </TextCustom>
            </View>

            <View style={styles.infoRow}>
              <TextCustom
                size="xs"
                fontFamily="medium"
                color={colors.text.label}>
                Branch
              </TextCustom>
              <TextCustom
                size="xs"
                fontFamily="semiBold"
                color={colors.primary}>
                New York
              </TextCustom>
            </View>
          </View>
        </View>
      ) : (
        <ScreenCaptureHandler style={styles.content}>
          {cards.length > 0 ? (
            <TouchableOpacity
              onPress={() => handlePressCard(String(cards[0].id))}
              activeOpacity={0.8}
              accessibilityLabel="Virtual Card"
              accessibilityRole="button"
              accessibilityHint="Go to Card Detail">
              <VirtualCard data={cards[0]} />
            </TouchableOpacity>
          ) : (
            <TextCustom style={styles.emptyText}>
              {ERROR_MESSAGES.NO_CARD_FOUND}
            </TextCustom>
          )}
        </ScreenCaptureHandler>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: colors.light,
  },

  subHeader: {
    paddingTop: 60,
  },

  tabRow: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 32,
    alignItems: 'center',
    marginLeft: 4,
    marginTop: 16,
  },

  tabButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabActive: {
    backgroundColor: colors.primary,
  },

  tabText: {
    color: colors.dark,
    fontSize: 16,
    fontWeight: '500',
    fontFamily: fontFamilies.medium,
  },

  tabTextActive: {
    color: colors.light,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fontFamilies.medium,
  },

  content: {
    flex: 1,
  },

  profileSection: {
    alignItems: 'center',
    marginBottom: 40,
  },

  userName: {
    fontSize: 24,
    fontFamily: fontFamilies.semiBold,
    color: colors.primary,
    marginTop: 16,
  },

  avatarWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 56,
    borderColor: colors.light,
  },

  accountInfo: {
    paddingHorizontal: 20,
    borderRadius: 15,
    backgroundColor: colors.background.body,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 4,
    justifyContent: 'center',
    paddingTop: 16,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: colors.dark,
  },
});

export default AccountAndCard;
