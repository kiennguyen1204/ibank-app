import { render, screen } from 'test-utils';

// Themes
import { colors } from '@/themes';

// Components
import Spinner from '../';

describe('Spinner Component', () => {
  it('renders correctly with custom size and color', () => {
    const customSize = 'large';
    const customColor = colors.primary;

    render(<Spinner size={customSize} color={customColor} />);

    // Check if the custom size and color are applied
    const activityIndicator = screen.getByTestId('spinner');
    expect(activityIndicator.props.size).toBe(customSize);
    expect(activityIndicator.props.color).toBe(customColor);
  });

  // Snapshot Tests
  it('matches snapshot with default props', () => {
    const tree = render(<Spinner />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot with custom size and color', () => {
    const customSize = 'large';
    const customColor = colors.primary;
    const tree = render(
      <Spinner size={customSize} color={customColor} />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
