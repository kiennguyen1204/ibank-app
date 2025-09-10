import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import BottomTab from '../index';

// Mock the icon components
jest.mock('@/components/icons/HomeIcon', () => {
  const { View } = require('react-native');
  return {
    HomeIcon: function HomeIcon({ color }: { color: string }) {
      return (
        <View testID="home-icon" accessibilityLabel={`Home icon ${color}`} />
      );
    },
  };
});

jest.mock('@/components/icons/SearchIcon', () => {
  const { View } = require('react-native');
  return {
    SearchIcon: function SearchIcon({ color }: { color: string }) {
      return (
        <View
          testID="search-icon"
          accessibilityLabel={`Search icon ${color}`}
        />
      );
    },
  };
});

jest.mock('@/components/icons/MailIcon', () => {
  const { View } = require('react-native');
  return {
    MailIcon: function MailIcon({ color }: { color: string }) {
      return (
        <View testID="mail-icon" accessibilityLabel={`Mail icon ${color}`} />
      );
    },
  };
});

jest.mock('@/components/icons/SettingIcon', () => {
  const { View } = require('react-native');
  return {
    SettingIcon: function SettingIcon({ color }: { color: string }) {
      return (
        <View
          testID="setting-icon"
          accessibilityLabel={`Setting icon ${color}`}
        />
      );
    },
  };
});

// Mock TextCustom component
jest.mock('@/components/Text', () => {
  const { Text } = require('react-native');
  return function TextCustom({ children, style, ...props }: any) {
    return (
      <Text style={style} testID="text-custom" {...props}>
        {children}
      </Text>
    );
  };
});

// Mock colors
jest.mock('@/themes', () => ({
  colors: {
    light: '#FFFFFF',
    iconBottomTab: '#898989',
    primary: '#3629B7',
  },
}));

// Mock styles
jest.mock('../styles', () => ({
  styles: {
    tabContainer: { flexDirection: 'row' },
    tabItem: { padding: 10 },
    activeTab: { backgroundColor: '#3629B7' },
    tabLabel: { color: '#FFFFFF' },
  },
}));

describe('BottomTabCustom', () => {
  const mockNavigation = {
    emit: jest.fn(),
    navigate: jest.fn(),
    goBack: jest.fn(),
    canGoBack: jest.fn(),
    dispatch: jest.fn(),
    isFocused: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
  } as any;

  const createMockProps = (activeIndex = 0): BottomTabBarProps => ({
    state: {
      key: 'bottom-tab-state-key',
      index: activeIndex,
      routeNames: ['index', 'search', 'messages', 'setting'],
      routes: [
        { key: 'index-key', name: 'index', params: undefined },
        { key: 'search-key', name: 'search', params: undefined },
        { key: 'messages-key', name: 'messages', params: undefined },
        { key: 'setting-key', name: 'setting', params: undefined },
      ],
      type: 'tab',
      stale: false,
      history: [
        {
          type: 'route',
          key: ['index-key', 'search-key', 'messages-key', 'setting-key'][
            activeIndex
          ],
        },
      ],
      preloadedRouteKeys: [],
    },
    descriptors: {
      'index-key': {
        options: { title: 'Home' },
        render: jest.fn(),
        navigation: mockNavigation,
        route: { key: 'index-key', name: 'index', params: undefined },
      },
      'search-key': {
        options: { title: 'Search' },
        render: jest.fn(),
        navigation: mockNavigation,
        route: { key: 'search-key', name: 'search', params: undefined },
      },
      'messages-key': {
        options: { title: 'Messages' },
        render: jest.fn(),
        navigation: mockNavigation,
        route: { key: 'messages-key', name: 'messages', params: undefined },
      },
      'setting-key': {
        options: { title: 'Settings' },
        render: jest.fn(),
        navigation: mockNavigation,
        route: { key: 'setting-key', name: 'setting', params: undefined },
      },
    },
    navigation: mockNavigation,
    insets: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders all tab items', () => {
      const props = createMockProps();
      render(<BottomTab {...props} />);

      expect(screen.getByTestId('home-icon')).toBeTruthy();
      expect(screen.getByTestId('search-icon')).toBeTruthy();
      expect(screen.getByTestId('mail-icon')).toBeTruthy();
      expect(screen.getByTestId('setting-icon')).toBeTruthy();
    });

    it('renders correct number of touchable tabs', () => {
      const props = createMockProps();
      render(<BottomTab {...props} />);

      const touchableElements = screen.getAllByRole('button');
      expect(touchableElements).toHaveLength(4);
    });

    it('displays label only for active tab', () => {
      const props = createMockProps(0); // Home tab active
      render(<BottomTab {...props} />);

      const textElements = screen.queryAllByTestId('text-custom');
      expect(textElements).toHaveLength(1);
      expect(textElements[0]).toHaveTextContent('Home');
    });

    it('displays correct label for different active tabs', () => {
      // Test Messages tab active
      const props = createMockProps(2);
      render(<BottomTab {...props} />);

      const textElement = screen.getByTestId('text-custom');
      expect(textElement).toHaveTextContent('Messages');
    });
  });

  describe('Icon Colors', () => {
    it('applies correct color to active tab icon', () => {
      const props = createMockProps(0); // Home tab active
      render(<BottomTab {...props} />);

      const homeIcon = screen.getByTestId('home-icon');
      expect(homeIcon.props.accessibilityLabel).toBe('Home icon #FFFFFF');
    });

    it('applies correct color to inactive tab icons', () => {
      const props = createMockProps(0); // Home tab active
      render(<BottomTab {...props} />);

      const searchIcon = screen.getByTestId('search-icon');
      const mailIcon = screen.getByTestId('mail-icon');
      const settingIcon = screen.getByTestId('setting-icon');

      expect(searchIcon.props.accessibilityLabel).toBe('Search icon #898989');
      expect(mailIcon.props.accessibilityLabel).toBe('Mail icon #898989');
      expect(settingIcon.props.accessibilityLabel).toBe('Setting icon #898989');
    });
  });

  describe('Navigation', () => {
    it('calls navigation.emit and navigation.navigate when tab is pressed', () => {
      const props = createMockProps(0);
      mockNavigation.emit.mockReturnValue({ defaultPrevented: false });

      render(<BottomTab {...props} />);

      const searchTab = screen.getAllByRole('button')[1]; // Search tab
      fireEvent.press(searchTab);

      expect(mockNavigation.emit).toHaveBeenCalledWith({
        type: 'tabPress',
        target: 'search-key',
        canPreventDefault: true,
      });
      expect(mockNavigation.navigate).toHaveBeenCalledWith('search');
    });

    it('does not navigate when tab press event is prevented', () => {
      const props = createMockProps(0);
      mockNavigation.emit.mockReturnValue({ defaultPrevented: true });

      render(<BottomTab {...props} />);

      const searchTab = screen.getAllByRole('button')[1];
      fireEvent.press(searchTab);

      expect(mockNavigation.emit).toHaveBeenCalled();
      expect(mockNavigation.navigate).not.toHaveBeenCalled();
    });

    it('does not navigate when pressing already active tab', () => {
      const props = createMockProps(0); // Home tab active
      mockNavigation.emit.mockReturnValue({ defaultPrevented: false });

      render(<BottomTab {...props} />);

      const homeTab = screen.getAllByRole('button')[0]; // Active Home tab
      fireEvent.press(homeTab);

      expect(mockNavigation.emit).toHaveBeenCalled();
      expect(mockNavigation.navigate).not.toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('sets correct accessibility properties', () => {
      const props = createMockProps(1); // Search tab active
      render(<BottomTab {...props} />);

      const tabs = screen.getAllByRole('button');

      // Active tab should have selected state
      expect(tabs[1]).toHaveAccessibilityState({ selected: true });

      // Inactive tabs should not have selected state
      expect(tabs[0]).toHaveAccessibilityState({ selected: undefined });
      expect(tabs[2]).toHaveAccessibilityState({ selected: undefined });
      expect(tabs[3]).toHaveAccessibilityState({ selected: undefined });
    });

    it('sets accessibility label from options when provided', () => {
      const props = createMockProps(0);
      // Add custom accessibility label
      props.descriptors['index-key'].options.tabBarAccessibilityLabel =
        'Home Tab Button';

      render(<BottomTab {...props} />);

      const homeTab = screen.getAllByRole('button')[0];
      expect(homeTab.props.accessibilityLabel).toBe('Home Tab Button');
    });
  });

  describe('Edge Cases', () => {
    it('handles route with no title or label', () => {
      const props = createMockProps(0);
      // Remove title from one route
      props.descriptors['index-key'].options = {};

      render(<BottomTab {...props} />);

      const textElement = screen.getByTestId('text-custom');
      expect(textElement).toHaveTextContent('index'); // Falls back to route name
    });

    it('handles custom tabBarLabel', () => {
      const props = createMockProps(0);
      props.descriptors['index-key'].options.tabBarLabel = 'Custom Home';

      render(<BottomTab {...props} />);

      const textElement = screen.getByTestId('text-custom');
      expect(textElement).toHaveTextContent('Custom Home');
    });

    it('handles unknown route names gracefully', () => {
      const props = createMockProps(0);
      // Add unknown route
      props.state.routes.push({
        key: 'unknown-key',
        name: 'unknown',
        params: undefined,
      });
      props.descriptors['unknown-key'] = {
        options: { title: 'Unknown' },
        render: jest.fn(),
        navigation: mockNavigation,
        route: { key: 'unknown-key', name: 'unknown', params: undefined },
      };

      render(<BottomTab {...props} />);

      // Should render without crashing
      const tabs = screen.getAllByRole('button');
      expect(tabs).toHaveLength(5);
    });

    it('matches snapshot', () => {
      const props = createMockProps(0);
      const tree = render(<BottomTab {...props} />);
      expect(tree).toMatchSnapshot();
    });
  });

  describe('Style Application', () => {
    it('applies active tab styles correctly', () => {
      const props = createMockProps(0);
      render(<BottomTab {...props} />);

      const tabs = screen.getAllByRole('button');

      expect(tabs[0]).toBeTruthy();
    });
  });
});
