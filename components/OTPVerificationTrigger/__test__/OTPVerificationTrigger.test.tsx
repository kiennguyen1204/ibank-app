import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';

// Component under test
import OTPVerificationTrigger from '..';

// Avoid style usage errors from StyleSheet objects in tests
jest.mock('../styles', () => ({
  styles: {
    container: {},
    input: {},
    button: {},
  },
}));

jest.mock('expo-image', () => ({
  Image: jest.fn(({ source, style, ...props }) => (
    <img
      src={source.uri}
      style={style}
      {...props}
      data-testid="expo-image-mock"
    />
  )),
}));

describe('OTPVerificationTrigger', () => {
  const baseProps = {
    label: 'Phone number',
    onSubmit: jest.fn(),
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders label and placeholder via Input', () => {
    const { getByText, getByPlaceholderText } = render(
      <OTPVerificationTrigger {...baseProps} placeholder="Enter your phone" />,
    );

    expect(getByText('Phone number')).toBeTruthy();
    expect(getByPlaceholderText('Enter your phone')).toBeTruthy();
  });

  it('renders default button text "Get OTP"', () => {
    const { getByText } = render(<OTPVerificationTrigger {...baseProps} />);
    expect(getByText('Get OTP')).toBeTruthy();
  });

  it('supports custom button text', () => {
    const { getByText } = render(
      <OTPVerificationTrigger {...baseProps} buttonText="Send Code" />,
    );
    expect(getByText('Send Code')).toBeTruthy();
  });

  it('calls onSubmit when button pressed', () => {
    const onSubmit = jest.fn();
    const { getByRole, getByText } = render(
      <OTPVerificationTrigger {...baseProps} onSubmit={onSubmit} />,
    );

    // Button is mocked with accessibilityRole="button"
    const button = getByRole('button');
    fireEvent.press(button);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    // sanity check the label still there
    expect(getByText('Phone number')).toBeTruthy();
  });

  it('shows verification description when phoneNumber & isDescription are provided', () => {
    const { getByText } = render(
      <OTPVerificationTrigger
        {...baseProps}
        phoneNumber="+84 912 345 678"
        isDescription
      />,
    );

    expect(
      getByText(/We texted you a code to verify your phone number/i),
    ).toBeTruthy();
    expect(getByText('+84 912 345 678')).toBeTruthy();
    expect(
      getByText(/This code will expired 10 minutes after this message/i),
    ).toBeTruthy();
  });

  it('does NOT show description if phoneNumber is missing', () => {
    const { queryByText } = render(
      <OTPVerificationTrigger {...baseProps} isDescription />,
    );

    expect(
      queryByText(/We texted you a code to verify your phone number/i),
    ).toBeNull();
  });

  it('does NOT show description if isDescription is false', () => {
    const { queryByText } = render(
      <OTPVerificationTrigger
        {...baseProps}
        phoneNumber="+84 912 345 678"
        isDescription={false}
      />,
    );

    expect(
      queryByText(/We texted you a code to verify your phone number/i),
    ).toBeNull();
  });

  it('matches snapshot (stable via mocked primitives)', () => {
    const { toJSON } = render(
      <OTPVerificationTrigger
        {...baseProps}
        placeholder="Enter your phone"
        phoneNumber="+84 912 345 678"
        isDescription
      />,
    );
    expect(toJSON()).toMatchSnapshot();
  });
});
