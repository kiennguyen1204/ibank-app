import React from 'react';
import { render } from '@testing-library/react-native';
import CardList from '..';
import { mockCardList } from '@/mocks/mockCardList';

jest.mock('expo-image', () => ({
  Image: 'Image',
}));

describe('CardList', () => {
  it('renders correctly with image and store name', () => {
    const container = render(<CardList data={mockCardList} />);
    expect(container).toMatchSnapshot();
  });
});
