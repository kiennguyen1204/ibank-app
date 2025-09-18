import { JSX } from 'react';

// Components
import { HomeIcon } from '@/components/icons/HomeIcon';
import { SearchIcon } from '@/components/icons/SearchIcon';
import { MailIcon } from '@/components/icons/MailIcon';
import { SettingIcon } from '@/components/icons/SettingIcon';

export const HIDE_SEGMENTS = [
  'transfer',
  'confirm-transfer',
  'transfer-successful',
  'app-information',
  'change-password',
  'change-biometric',
  'change-push-notification',
  'transaction-report',
  'account-and-card',
  'cards', // cover dynamic route: cards/[id]
];

export const ROUTE_ICONS: Record<string, (color: string) => JSX.Element> = {
  index: color => <HomeIcon color={color} />,
  search: color => <SearchIcon color={color} />,
  messages: color => <MailIcon color={color} />,
  setting: color => <SettingIcon color={color} />,
};
