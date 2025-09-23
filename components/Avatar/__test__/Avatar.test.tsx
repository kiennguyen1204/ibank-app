import { render, screen } from 'test-utils';

// Components
import Avatar from '../index';

jest.mock('expo-image', () => ({
  Image: jest.fn(({ source, style, ...props }) => (
    <img
      src={source.uri}
      style={style}
      {...props}
      data-testid="expo-image-mock"
    />
  )),
}));

describe('Avatar Component', () => {
  it('renders correctly with default props', () => {
    const tree = render(
      <Avatar avatarUrl="https://example.com/avatar.jpg" />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });
  it('renders correctly with default size', () => {
    render(<Avatar avatarUrl="https://example.com/avatar.jpg" />);

    const image = screen.getByTestId('avatar-image');
    expect(image).toBeTruthy();
  });

  it('renders correctly with custom size', () => {
    render(<Avatar avatarUrl="https://example.com/avatar.jpg" size={100} />);

    const image = screen.getByTestId('avatar-image');
    expect(image).toBeTruthy();
  });

  it('renders correctly without avatarUrl', () => {
    const tree = render(<Avatar />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
