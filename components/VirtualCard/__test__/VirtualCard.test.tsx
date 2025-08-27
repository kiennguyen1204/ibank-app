import { render } from '@testing-library/react-native';
import VirtualCard from '..';
import { cardInfo } from '@/mocks/mockCardInfo';

describe('VirtualCard', () => {
  it('renders correctly information', () => {
    const container = render(<VirtualCard data={cardInfo} />);
    expect(container).toMatchSnapshot();
  });
});
