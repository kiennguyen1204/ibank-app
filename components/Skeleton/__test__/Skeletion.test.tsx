import { Animated, View } from 'react-native';
import { render, screen } from 'test-utils';

// Components
import Skeleton from '../index';

describe('Skeleton Component', () => {
  // Mock Animated to prevent actual animations
  beforeEach(() => {
    jest.spyOn(Animated, 'loop').mockImplementation(() => ({
      start: jest.fn(),
      stop: jest.fn(),
      reset: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('uses custom renderItem when provided', () => {
    const customRenderItem = jest.fn((index: number) => (
      <View testID={`custom-skeleton-${index}`} />
    ));

    render(<Skeleton lines={2} renderItem={customRenderItem} />);

    expect(customRenderItem).toHaveBeenCalledTimes(2);
    const customSkeletons = screen.getAllByTestId(/custom-skeleton-/);
    expect(customSkeletons.length).toBe(2);
  });

  it('matches snapshot with default props', () => {
    const tree = render(<Skeleton />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot with multiple lines', () => {
    const tree = render(<Skeleton lines={3} />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
