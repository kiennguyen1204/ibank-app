import NetworkStatusBanner from '..';
import { render } from 'test-utils';

// Mock NetInfo
jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(() => () => {}),
}));

// Mock TanStack Query onlineManager
jest.mock('@tanstack/react-query', () => {
  const actual = jest.requireActual('@tanstack/react-query');
  return {
    ...actual,
    onlineManager: {
      setEventListener: jest.fn(),
    },
  };
});

describe('NetworkStatusBanner', () => {
  it('should render component without crashing', () => {
    const result = render(<NetworkStatusBanner />);
    expect(result).toBeTruthy();
  });

  it('should match snapshot', () => {
    const tree = render(<NetworkStatusBanner />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
