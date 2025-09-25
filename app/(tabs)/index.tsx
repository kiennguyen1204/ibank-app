import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useMemo, useCallback } from 'react';
import { router } from 'expo-router';
import { FlashList } from '@shopify/flash-list';

// Themes
import { colors } from '@/themes';

// Stores
import { useAuthStore } from '@/stores';

// Constants
import { LIST_ITEM_TYPES, MENU, MENU_OPTIONS, ROUTES } from '@/constants';

// Hooks
import { useGetCardsByUserId } from '@/hooks';

// Components
import {
  Avatar,
  Skeleton,
  VirtualCard,
  CardList,
  TextCustom,
} from '@/components';
import { BellIcon } from '@/components/icons/BellIcon';

interface ListItem {
  key: string;
  type: typeof LIST_ITEM_TYPES.VIRTUAL_CARD | typeof LIST_ITEM_TYPES.CARD_LIST;
}

const HomeScreen = () => {
  const { user, userId } = useAuthStore();

  const { data: cardsData = [], isLoading } = useGetCardsByUserId(userId);

  const card = cardsData?.[0] || {};

  const cardListData = useMemo(
    () =>
      MENU.map(i => ({
        ...i,
        onPress: () => {
          i.path && router.push(i.path);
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
                accessibilityLabel="Virtual Card"
                accessibilityRole="button"
                accessibilityHint="Go to Card Detail"
                onPress={() => router.push(ROUTES.ACCOUNT_AND_CARD)}>
                <VirtualCard data={card} />
              </TouchableOpacity>
            </View>
          );
        case LIST_ITEM_TYPES.CARD_LIST:
          return (
            <CardList
              data={cardListData}
              numColumns={3}
              style={styles.cardList}
            />
          );
        default:
          return null;
      }
    },
    [card, cardListData],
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
        {isLoading ? (
          <View style={styles.skeleton}>
            <Skeleton style={{ height: 200 }} />

            <View style={styles.skeletonWrapper}>
              <Skeleton style={styles.skeletonItem} lines={3} />
            </View>
            <View style={styles.skeletonWrapper}>
              <Skeleton style={styles.skeletonItem} lines={3} />
            </View>
          </View>
        ) : (
          <FlashList
            data={MENU_OPTIONS}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews={true}
            estimatedItemSize={300}
            getItemType={item => item.type}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.body,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 50,
    paddingBottom: 30,
    backgroundColor: colors.primary,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  greeting: {
    paddingVertical: 30,
    marginLeft: 20,
  },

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

  skeletonWrapper: {
    flexDirection: 'row',
    gap: 7,
    justifyContent: 'center',
  },

  skeletonItem: {
    width: 100,
  },

  skeleton: {
    gap: 20,
    padding: 24,
    marginTop: 20,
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
    backgroundColor: colors.background.body,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 8,
    },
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
