export const LIST_ITEM_TYPES = {
  VIRTUAL_CARD: 'virtualCard',
  CARD_LIST: 'cardList',
} as const;

export type ListItemType =
  (typeof LIST_ITEM_TYPES)[keyof typeof LIST_ITEM_TYPES];

export const MENU_OPTIONS = [
  { key: LIST_ITEM_TYPES.VIRTUAL_CARD, type: LIST_ITEM_TYPES.VIRTUAL_CARD },
  { key: LIST_ITEM_TYPES.CARD_LIST, type: LIST_ITEM_TYPES.CARD_LIST },
];
