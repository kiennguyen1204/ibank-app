import '@testing-library/jest-native/extend-expect';

import { render, screen } from 'test-utils';

// Themes
import { colors } from '@/themes';

// Components
import Text, { TextCustomProps } from '..';

describe('Text', () => {
  const setup = (props?: TextCustomProps) => render(<Text {...props} />);

  it('should render correctly', () => {
    const { toJSON } = setup();
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render correctly with given props', () => {
    setup({
      color: colors.dark,
      fontFamily: 'regular',
      size: 'md',
      children: 'Mock title',
    });
    expect(screen.getByText('Mock title')).toBeTruthy();
    expect(screen.getByText('Mock title')).toBeVisible();
  });

  it('should use fallback values for invalid size and fontFamily', () => {
    setup({
      // @ts-ignore - Testing fallback with invalid values
      size: 'invalid-size',
      // @ts-ignore - Testing fallback with invalid values
      fontFamily: 'invalid-font',
      children: 'Fallback test',
    });
    expect(screen.getByText('Fallback test')).toBeTruthy();
  });

  it('should apply custom style prop', () => {
    const customStyle = { color: 'blue', fontSize: 18 };
    const { getByText } = render(<Text style={customStyle}>Styled text</Text>);
    const textElement = getByText('Styled text');
    expect(textElement).toHaveStyle(customStyle);
  });

  it('should render without style prop', () => {
    setup({
      children: 'No style test',
    });
    expect(screen.getByText('No style test')).toBeTruthy();
  });
});
