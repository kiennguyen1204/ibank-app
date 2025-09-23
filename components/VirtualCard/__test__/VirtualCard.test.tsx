import { render } from '@testing-library/react-native';
import VirtualCard from '..';
import { cardInfo } from '@/mocks/mockCardInfo';

describe('VirtualCard', () => {
  it('renders correctly information', () => {
    const container = render(<VirtualCard data={cardInfo} />);
    expect(container).toMatchSnapshot();
  });

  it('renders correctly with no data', () => {
    const container = render(<VirtualCard />);
    expect(container).toMatchSnapshot();
  });

  it('renders correctly with 16 digit card number', () => {
    const dataWith16Digits = { ...cardInfo, cardNumber: '1234567890123456' };
    const container = render(<VirtualCard data={dataWith16Digits} />);
    expect(container).toMatchSnapshot();
  });
});
