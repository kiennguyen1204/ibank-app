import React from 'react';
import { render } from 'test-utils';

import SubHeader from '../index';

describe('SubHeader Component', () => {
  it('matches snapshot with default props', () => {
    const tree = render(<SubHeader title="My Title" />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot with onBackPress', () => {
    const mockOnBackPress = jest.fn();
    const tree = render(
      <SubHeader title="My Title" onBackPress={mockOnBackPress} />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
