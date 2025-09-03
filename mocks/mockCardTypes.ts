export const CARD_TYPES = {
  PREMIUM: 'Premium Account',
  STANDARD: 'Standard Account',
  BUSINESS: 'Business Account',
  STUDENT: 'Student Account',
} as const;

export type CardType = (typeof CARD_TYPES)[keyof typeof CARD_TYPES];
