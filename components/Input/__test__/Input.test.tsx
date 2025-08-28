import { render, screen } from 'test-utils';

// Components
import Input from '../index';
import { styles } from '../styles';

describe('Input Component', () => {
  // Unit Tests
  it('renders correctly with default props', () => {
    render(<Input />);

    // Check if the TextInput is rendered
    const textInput = screen.getByTestId('text-input');
    expect(textInput).toBeTruthy();

    // Check if the label and error are not rendered
    const label = screen.queryByTestId('input-label');
    const error = screen.queryByTestId('input-error');
    expect(label).toBeNull();
    expect(error).toBeNull();
  });

  it.skip('renders correctly with a label', () => {
    const labelText = 'Username';
    render(<Input label={labelText} />);

    // Check if the label is rendered
    const label = screen.getByText(labelText);
    expect(label).toBeTruthy();
    expect(label.props.style).toEqual(styles.label);
  });

  it('renders correctly with an error message', () => {
    const errorText = 'Invalid input';
    render(<Input error={errorText} />);

    // Check if the error message is rendered
    const error = screen.getByText(errorText);
    expect(error).toBeTruthy();
    expect(error.props.style).toEqual(styles.error);
  });

  // Snapshot Tests
  it('matches snapshot with default props', () => {
    const tree = render(<Input />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot with a label', () => {
    const labelText = 'Username';
    const tree = render(<Input label={labelText} />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot with an error message', () => {
    const errorText = 'Invalid input';
    const tree = render(<Input error={errorText} />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
