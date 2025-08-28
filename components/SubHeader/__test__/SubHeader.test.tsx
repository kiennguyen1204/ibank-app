import React from 'react';
import { render } from 'test-utils';

import SubHeader from '../index';

describe('SubHeader Component', () => {
  it('matches snapshot with default props', () => {
    const tree = render(<SubHeader title="My Title" />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
