import NetworkStatusBanner from '..';
import { render } from 'test-utils';

jest.mock('expo-image', () => ({
  Image: 'Image',
}));

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
  signInWithPhoneNumber: jest.fn(async (_auth, _phone) => ({
    verificationId: 'test-verification-id',
  })),
  PhoneAuthProvider: {
    credential: jest.fn((verificationId: string, code: string) => ({
      providerId: 'phone',
      verificationId,
      code,
    })),
  },
  signInWithCredential: jest.fn(async (_auth, _credential) => ({
    user: { uid: 'uid-test' },
  })),
}));

jest.mock('@tanstack/react-query', () => {
  const actual = jest.requireActual('@tanstack/react-query');
  return {
    ...actual,
    onlineManager: {
      setEventListener: jest.fn(),
    },
  };
});

describe('NetworkStatusBanner', () => {
  it('should match snapshot with default props', () => {
    const tree = render(<NetworkStatusBanner />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
