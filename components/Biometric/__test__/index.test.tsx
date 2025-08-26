import { render } from '@testing-library/react-native';
import Biometric from '../index';

describe('Biometric', () => {
  it('renders FingerprintIcon by default', () => {
    const { getByTestId } = render(<Biometric />);
    expect(getByTestId('fingerprint-icon')).toBeTruthy();
  });

  it('renders FaceIdIcon when mode is face', () => {
    const { getByTestId } = render(<Biometric mode="face" />);
    expect(getByTestId('faceid-icon')).toBeTruthy();
  });

  it('applies custom style to View', () => {
    const style = { backgroundColor: 'red' };
    const { getByTestId } = render(<Biometric style={style} />);
    const view = getByTestId('biometric-view');
    expect(view.props.style).toMatchObject(style);
  });
});
