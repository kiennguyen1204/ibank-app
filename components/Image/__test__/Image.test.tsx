import { render } from 'test-utils';
import ImageComponent from '../index';

// Mock expo-image
jest.mock('expo-image', () => ({
  Image: jest.fn(props => <img {...props} data-testid="expo-image-mock" />),
}));

describe('Image Component', () => {
  const mockSource = { uri: 'https://example.com/image.jpg' };

  it('renders correctly with default props (Snapshot)', () => {
    const tree = render(<ImageComponent source={mockSource} />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
