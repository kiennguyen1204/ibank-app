import { render, fireEvent } from '@testing-library/react-native';
import CardItem from '../index';

jest.mock('expo-image', () => ({
  Image: 'Image',
}));

describe('CardItem', () => {
  it('renders title and icon', () => {
    const container = render(
      <CardItem icon="wallet" title="Account and Card" />,
    );
    expect(container).toMatchSnapshot();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByRole } = render(
      <CardItem icon="wallet" title="Account and Card" onPress={onPress} />,
    );
    fireEvent.press(getByRole('button'));
    expect(onPress).toHaveBeenCalled();
  });

  it('renders with unknown icon (fallback)', () => {
    const container = render(<CardItem icon="unknown" title="Unknown Item" />);
    expect(container).toMatchSnapshot();
  });
});
