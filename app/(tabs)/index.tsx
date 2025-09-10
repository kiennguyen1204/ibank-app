import { View, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useMemo, useCallback } from 'react';
import { router } from 'expo-router';

// Mocks
import { mockCardList } from '@/mocks/mockCardList';
import { CARD_TYPES } from '@/mocks/mockCardTypes';

// Themes
import { colors } from '@/themes';

// Components
import Avatar from '@/components/Avatar';
import VirtualCard from '@/components/VirtualCard';
import CardList from '@/components/CardList';
import TextCustom from '@/components/Text';
import { BellIcon } from '@/components/icons/BellIcon';

// Stores
import { useAuthStore } from '@/stores';

// Constants
import { LIST_ITEM_TYPES, ROUTES } from '@/constants';

// Hooks
import { useGetCardsByUserId } from '@/hooks';

// Utils

interface ListItem {
  key: string;
  type: typeof LIST_ITEM_TYPES.VIRTUAL_CARD | typeof LIST_ITEM_TYPES.CARD_LIST;
}

const HomeScreen = () => {
  const { user, userId } = useAuthStore();

  const { data: userCards } = useGetCardsByUserId(userId);

  const data: ListItem[] = useMemo(
    () => [
      { key: LIST_ITEM_TYPES.VIRTUAL_CARD, type: LIST_ITEM_TYPES.VIRTUAL_CARD },
      { key: LIST_ITEM_TYPES.CARD_LIST, type: LIST_ITEM_TYPES.CARD_LIST },
    ],
    [],
  );

  const userCardData = useMemo(() => {
    const cardData = userCards?.[0];
    if (cardData) {
      return {
        id: cardData.id,
        name: cardData.name,
        cardType: cardData.cardType,
        cardNumber: cardData.cardNumber,
        balance: cardData.balance,
      };
    }

    return {
      id: user?.id ? parseInt(user.id) : 1,
      name: user?.name || 'User',
      cardType: CARD_TYPES.PREMIUM,
      cardNumber: '0000000000000000',
      balance: 0,
    };
  }, [userCards, user?.id, user?.name]);

  const cardListData = useMemo(
    () =>
      mockCardList.map(i => ({
        ...i,
        onPress: () => {
          if (i.key === 'transfer') {
            router.push(ROUTES.TRANSFER);
          }

          if (i.key === 'transaction') {
            router.push(ROUTES.TRANSACTION_REPORT);
          }
          if (i.key === 'account') {
            router.push(ROUTES.ACCOUNT_AND_CARD);
          }
        },
      })),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: ListItem }) => {
      switch (item.type) {
        case LIST_ITEM_TYPES.VIRTUAL_CARD:
          return (
            <View style={styles.cardWrapper}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => router.push(ROUTES.ACCOUNT_AND_CARD)}>
                <VirtualCard data={userCardData} />
              </TouchableOpacity>
            </View>
          );
        case LIST_ITEM_TYPES.CARD_LIST:
          return (
            <View style={{ marginHorizontal: 16 }}>
              <CardList
                data={cardListData}
                numColumns={3}
                style={styles.cardList}
              />
            </View>
          );
        default:
          return null;
      }
    },
    [userCardData, cardListData],
  );

  const keyExtractor = useCallback((item: ListItem) => item.key, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Avatar size={60} />
          <View style={styles.greeting}>
            <TextCustom color={colors.light} fontFamily="medium">
              Hi, {user?.name || 'User'}
            </TextCustom>
          </View>
        </View>

        <TouchableOpacity
          style={styles.bell}
          accessible
          accessibilityRole="button">
          <BellIcon color={colors.light} width={26} height={28} />
          <View style={styles.badge} />
        </TouchableOpacity>
      </View>

      <View style={styles.panel}>
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          windowSize={10}
          initialNumToRender={2}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfdfe',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 59,
    paddingBottom: 30,
    backgroundColor: colors.primary,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  greeting: { paddingVertical: 30, marginLeft: 20 },

  bell: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    right: 4,
    top: 1,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.notificationNumber,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 20,
  },

  panel: {
    flex: 1,
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: '#fdfdfe',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 4,
    overflow: 'hidden',
  },

  cardWrapper: {
    alignItems: 'center',
    marginTop: -24,
    marginBottom: 8,
    overflow: 'visible',
  },
  cardList: {
    paddingHorizontal: 18,
    paddingTop: 18,
  },
});

export default HomeScreen;
