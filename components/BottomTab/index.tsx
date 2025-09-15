import { View, TouchableOpacity } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { usePathname } from 'expo-router';

// Components
import { HomeIcon } from '@/components/icons/HomeIcon';
import { SearchIcon } from '@/components/icons/SearchIcon';
import { MailIcon } from '@/components/icons/MailIcon';
import { SettingIcon } from '@/components/icons/SettingIcon';
import TextCustom from '@/components/Text';

// Style & Theme
import { styles } from './styles';
import { colors } from '@/themes';

const HIDE_SEGMENTS = [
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

const isHiddenSegment = (pathname: string) =>
  HIDE_SEGMENTS.some(seg => pathname.includes(seg));

const isHiddenRouteName = (name: string) =>
  HIDE_SEGMENTS.includes(name) || name.startsWith('cards');

const BottomTabCustom = ({
  state,
  descriptors,
  navigation,
}: Readonly<BottomTabBarProps>) => {
  const pathname = usePathname();

  if (isHiddenSegment(pathname)) return null;

  const visibleRoutes = state.routes.filter(r => !isHiddenRouteName(r.name));

  return (
    <View style={styles.tabContainer}>
      {visibleRoutes.map(route => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;

        const focusedKey = state.routes[state.index]?.key;
        const isFocused = focusedKey === route.key;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name as never);
          }
        };

        const color = isFocused ? colors.light : colors.iconBottomTab;

        const getIcon = () => {
          switch (route.name) {
            case 'index':
              return <HomeIcon color={color} />;
            case 'search':
              return <SearchIcon color={color} />;
            case 'messages':
              return <MailIcon color={color} />;
            case 'setting':
              return <SettingIcon color={color} />;
            default:
              return null;
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            style={styles.tabItem}>
            {isFocused ? (
              <View style={styles.pill}>
                {getIcon()}
                <TextCustom style={styles.tabLabel}>
                  {typeof label === 'string' ? label : route.name}
                </TextCustom>
              </View>
            ) : (
              getIcon()
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomTabCustom;
