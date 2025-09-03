import NetworkStatusBanner from '..';
import { render } from 'test-utils';

jest.mock('expo-image', () => ({
  Image: 'Image',
}));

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
  it('should match snapshot with default props', () => {
    const tree = render(<NetworkStatusBanner />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
