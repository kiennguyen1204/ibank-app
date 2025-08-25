import { fireEvent, render, screen } from 'test-utils';

// Components
import Button from '../index';

describe('Button Component', () => {
  it('matches snapshot with default props', () => {
    const tree = render(
      <Button isLoading title="button">
        Click Me
      </Button>,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('renders correctly with default props', () => {
    render(<Button title="button">Click Me</Button>);

    // Check if the text is rendered
    const buttonText = screen.getByText('Click Me');
    expect(buttonText).toBeTruthy();
  });

  it('triggers onPress event when clicked', () => {
    const onPressMock = jest.fn();
    render(
      <Button onPress={onPressMock} title="button">
        Clickable Button
      </Button>,
    );
    const button = screen.getByText('Clickable Button');

    // Simulate a button press
    fireEvent.press(button);

    // Check if the onPress function was called
    expect(onPressMock).toHaveBeenCalled();
  });

  it('renders with custom text styles', () => {
    const customTextStyle = { fontSize: 20, color: 'red' };
    render(
      <Button textStyle={customTextStyle} title="button" disabled>
        Styled Text
      </Button>,
    );
    const textElement = screen.getByText('Styled Text');

    // Check if the custom text styles are applied
    expect(textElement.props.style).toContainEqual(
      expect.objectContaining(customTextStyle),
    );
  });
});
