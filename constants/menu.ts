import { CardListItem } from '@/components/CardList';
import { ROUTES } from './routes';

export const MENU: CardListItem[] = [
  {
    key: 'account',
    icon: 'wallet',
    title: 'Account and Card',
    path: ROUTES.ACCOUNT_AND_CARD,
  },
  {
    key: 'transfer',
    icon: 'transfer',
    title: 'Transfer',
    path: ROUTES.TRANSFER,
  },
  {
    key: 'transaction',
    icon: 'transaction',
    title: 'Transaction Report',
    path: ROUTES.TRANSACTION_REPORT,
  },
  {
    key: 'credit',
    icon: 'credit',
    title: 'Credit card',
  },

  {
    key: 'withdraw',
    icon: 'withdraw',
    title: 'Withdraw',
  },

  {
    key: 'save',
    icon: 'save',
    title: 'Save online',
  },

  {
    key: 'mobile-pay',
    icon: 'mobile',
    title: 'Mobile Prepaid',
  },

  {
    key: 'beneficiary',
    icon: 'beneficiary',
    title: 'Beneficiary',
  },
  {
    key: 'bill',
    icon: 'bill',
    title: 'Bill',
  },
];
