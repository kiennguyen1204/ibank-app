import { useMemo, useState } from 'react';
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
import Button from '@/components/Button';
import VirtualCard from '@/components/VirtualCard';
import {
  Avatar,
  SubHeader,
  TextCustom,
  ScreenCaptureHandler,
} from '@/components';

const TABS = {
  ACCOUNT: 'Account',
  CARD: 'Card',
} as const;

const AccountAndCard = () => {
  const router = useRouter();
  const { user, userId } = useAuthStore();
  const { data: userCards } = useGetCardsByUserId(userId);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[keyof typeof TABS]>(
    TABS.ACCOUNT,
  );

  const cards = useMemo(() => userCards ?? [], [userCards]);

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
        <Button
          title={TABS.ACCOUNT}
          variant={activeTab === TABS.ACCOUNT ? 'primary' : 'secondary'}
          onPress={() => setActiveTab(TABS.ACCOUNT)}
          style={[
            styles.tabButton,
            activeTab === TABS.ACCOUNT && styles.tabActive,
          ]}
          textStyle={[
            styles.tabText,
            activeTab === TABS.ACCOUNT && styles.tabTextActive,
          ]}
        />

        <Button
          title={TABS.CARD}
          variant={activeTab === TABS.CARD ? 'primary' : 'secondary'}
          onPress={() => setActiveTab(TABS.CARD)}
          style={[
            styles.tabButton,
            activeTab === TABS.CARD && styles.tabActive,
          ]}
          textStyle={[
            styles.tabText,
            activeTab === TABS.CARD && styles.tabTextActive,
          ]}
        />
      </View>

      {activeTab === TABS.ACCOUNT ? (
        <View style={styles.content}>
          <View style={styles.profileSection}>
            <View style={styles.avatarWrap}>
              <Avatar size={100} avatarUrl={user?.avatar} />
            </View>
            <TextCustom style={styles.userName}>
              {user?.name ?? 'John Smith'}
            </TextCustom>
          </View>

          <View style={styles.accountInfo}>
            <View style={styles.infoRow}>
              <TextCustom size="base" fontFamily="semiBold" color={colors.dark}>
                Account 1
              </TextCustom>
              <TextCustom size="base" fontFamily="semiBold" color={colors.dark}>
                {cards[0]?.cardNumber}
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
                ${cards[0]?.balance}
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
              activeOpacity={0.8}>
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
    paddingTop: 36,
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
    fontWeight: '600',
    color: '#3629B7',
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
    backgroundColor: '#fdfdfe',
    shadowColor: '#000',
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

  balanceValue: {
    fontSize: 16,
    color: '#3629B7',
    fontWeight: '600',
  },

  branchValue: {
    fontSize: 16,
    color: '#3629B7',
    fontWeight: '600',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#898989',
  },

  // Legacy styles kept for compatibility
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    backgroundColor: 'transparent',
    marginRight: 8,
  },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 28,
    marginRight: 8,
  },
  cardWrapper: { marginTop: 8 },
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700', marginBottom: 18 },
  name: { marginTop: 6, fontSize: 18, fontWeight: '500' },
  email: { marginTop: 8, fontSize: 16, color: '#222' },
  phone: { marginTop: 12, fontSize: 16, color: '#222' },
});

export default AccountAndCard;
