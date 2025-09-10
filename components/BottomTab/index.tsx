import { View, TouchableOpacity } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

// Components
import { HomeIcon } from '@/components/icons/HomeIcon';
import { SearchIcon } from '@/components/icons/SearchIcon';
import { MailIcon } from '@/components/icons/MailIcon';
import { SettingIcon } from '@/components/icons/SettingIcon';
import TextCustom from '@/components/Text';

// Style
import { styles } from './styles';

// Themes
import { colors } from '@/themes';

const BottomTabCustom = ({
  state,
  descriptors,
  navigation,
}: Readonly<BottomTabBarProps>) => {
  return (
    <View style={styles.tabContainer}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;

        const isFocused = state.index === index;

        if (route.name === 'transfer') return null;
        if (route.name === 'confirm-transfer') return null;
        if (route.name === 'transfer-successful') return null;
        if (route.name === 'app-information') return null;
        if (route.name === 'change-password') return null;
        if (route.name === 'change-biometric') return null;
        if (route.name === 'change-push-notification') return null;
        if (route.name === 'transaction-report') return null;
        if (route.name === 'account-and-card') return null;
        if (route.name === 'cards/[id]') return null;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Get the appropriate icon
        const getIcon = () => {
          const color = isFocused ? colors.light : colors.iconBottomTab;
          switch (route.name) {
            case 'index':
              return <HomeIcon width={20} height={20} color={color} />;
            case 'search':
              return <SearchIcon width={20} height={20} color={color} />;
            case 'messages':
              return <MailIcon width={20} height={20} color={color} />;
            case 'setting':
              return <SettingIcon width={20} height={20} color={color} />;
            default:
              return null;
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            style={[styles.tabItem, isFocused && styles.activeTab]}>
            {getIcon()}
            {isFocused && (
              <TextCustom style={styles.tabLabel}>
                {typeof label === 'string' ? label : route.name}
              </TextCustom>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomTabCustom;
