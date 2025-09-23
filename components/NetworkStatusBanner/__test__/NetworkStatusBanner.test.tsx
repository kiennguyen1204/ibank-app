// Mock NetInfo
jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(),
}));

// Mock TanStack Query onlineManager
jest.mock('@tanstack/react-query', () => {
  const actual = jest.requireActual('@tanstack/react-query');
  return {
    ...actual,
    onlineManager: {
      setEventListener: jest.fn(callback => {
        // Call the callback with a setOnline function
        callback((online: boolean) => {
          // This would normally update the onlineManager's state
        });
      }),
    },
  };
});

import NetworkStatusBanner from '..';
import { render } from 'test-utils';

describe('NetworkStatusBanner', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render component without crashing', () => {
    const result = render(<NetworkStatusBanner />);
    expect(result).toBeTruthy();
  });

  it('should match snapshot', () => {
    const tree = render(<NetworkStatusBanner />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('should show banner when offline', () => {
    // Mock NetInfo to be offline
    const mockNetInfo = require('@react-native-community/netinfo');
    mockNetInfo.addEventListener.mockImplementation(
      (callback: (arg0: { isConnected: boolean }) => void) => {
        callback({ isConnected: false });
        return jest.fn(); // unsubscribe function
      },
    );

    const { getByText } = render(<NetworkStatusBanner />);

    expect(getByText('No Internet Connection')).toBeTruthy();
  });

  it('should not show banner when online', () => {
    // Mock NetInfo to be online
    const mockNetInfo = require('@react-native-community/netinfo');
    mockNetInfo.addEventListener.mockImplementation(
      (callback: (arg0: { isConnected: boolean }) => void) => {
        callback({ isConnected: true });
        return jest.fn(); // unsubscribe function
      },
    );

    const { queryByText } = render(<NetworkStatusBanner />);

    expect(queryByText('No Internet Connection')).toBeNull();
  });
});
