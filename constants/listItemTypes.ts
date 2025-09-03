export const LIST_ITEM_TYPES = {
  VIRTUAL_CARD: 'virtualCard',
  CARD_LIST: 'cardList',
} as const;

export type ListItemType =
  (typeof LIST_ITEM_TYPES)[keyof typeof LIST_ITEM_TYPES];
