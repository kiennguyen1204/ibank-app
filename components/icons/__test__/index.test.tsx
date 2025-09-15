import React from 'react';
import { render } from '@/test-utils';

import { HomeIcon, SettingIcon, SearchIcon, MailIcon } from '../index';

describe('Icons', () => {
  it('should render HomeIcon without crashing', () => {
    expect(() => render(<HomeIcon />)).not.toThrow();
  });

  it('should render SettingIcon without crashing', () => {
    expect(() => render(<SettingIcon />)).not.toThrow();
  });

  it('should render SearchIcon without crashing', () => {
    expect(() => render(<SearchIcon />)).not.toThrow();
  });

  it('should render MailIcon without crashing', () => {
    expect(() => render(<MailIcon />)).not.toThrow();
  });

  it('should render HomeIcon with custom props', () => {
    expect(() =>
      render(<HomeIcon width={32} height={32} color="#FF0000" />),
    ).not.toThrow();
  });
});
