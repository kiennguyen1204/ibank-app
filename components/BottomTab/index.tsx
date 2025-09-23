import { View, TouchableOpacity } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { usePathname } from 'expo-router';

// Constants
import { HIDE_SEGMENTS, ROUTE_ICONS } from '@/constants';

// Style & Theme
import { styles } from './styles';
import { colors } from '@/themes';

import TextCustom from '@/components/Text';

const isHiddenSegment = (pathname: string) => {
  if (!Array.isArray(HIDE_SEGMENTS)) return false;
  return HIDE_SEGMENTS.some(seg => pathname.includes(seg));
};

const isHiddenRouteName = (name: string) => {
  if (!Array.isArray(HIDE_SEGMENTS)) return false;
  return HIDE_SEGMENTS.includes(name) || name.startsWith('cards');
};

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
          const IconComponent = ROUTE_ICONS[route.name];
          return IconComponent ? IconComponent(color) : null;
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={typeof label === 'string' ? label : route.name}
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
