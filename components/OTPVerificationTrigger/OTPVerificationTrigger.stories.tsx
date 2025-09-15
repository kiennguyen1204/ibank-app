import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import { useState } from 'react';
import OTPVerificationTrigger from './index';

const meta: Meta<typeof OTPVerificationTrigger> = {
  title: 'components/OTPVerificationTrigger',
  component: OTPVerificationTrigger,
};

export default meta;
type Story = StoryObj<typeof OTPVerificationTrigger>;

const OTPVerificationTriggerWithState = (args: any) => {
  const [otpValue, setOtpValue] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [disabledResend, setDisabledResend] = useState(false);

  const handleResend = () => {
    setIsResending(true);
    setDisabledResend(true);

    // Simulate API call
    setTimeout(() => {
      setIsResending(false);
      setDisabledResend(false);
    }, 2000);
  };

  return (
    <OTPVerificationTrigger
      {...args}
      value={otpValue}
      onChangeText={setOtpValue}
      onResend={handleResend}
      isResending={isResending}
      disabledResend={disabledResend}
    />
  );
};

export const Default: Story = {
  render: args => <OTPVerificationTriggerWithState {...args} />,
  args: {
    label: 'Enter OTP Code',
    placeholder: '123456',
  },
};

export const WithDescription: Story = {
  render: args => <OTPVerificationTriggerWithState {...args} />,
  args: {
    label: 'Enter OTP Code',
    placeholder: '123456',
    phoneNumber: '+84123456789',
    isDescription: true,
  },
};

export const WithoutDescription: Story = {
  render: args => <OTPVerificationTriggerWithState {...args} />,
  args: {
    label: 'Enter OTP Code',
    placeholder: '123456',
    phoneNumber: '+84123456789',
    isDescription: false,
  },
};

export const CustomButtonText: Story = {
  render: args => <OTPVerificationTriggerWithState {...args} />,
  args: {
    label: 'Verification Code',
    placeholder: 'Enter 6-digit code',
    buttonText: 'Send Code',
    phoneNumber: '+84123456789',
    isDescription: true,
  },
};

export const WithValue: Story = {
  render: () => {
    const WithValueComponent = () => {
      const [otpValue, setOtpValue] = useState('12345');
      const [isResending, setIsResending] = useState(false);
      const [disabledResend, setDisabledResend] = useState(false);

      const handleResend = () => {
        setIsResending(true);
        setDisabledResend(true);
        setTimeout(() => {
          setIsResending(false);
          setDisabledResend(false);
        }, 2000);
      };

      return (
        <OTPVerificationTrigger
          label="Enter OTP Code"
          placeholder="123456"
          phoneNumber="+84123456789"
          isDescription={true}
          value={otpValue}
          onChangeText={setOtpValue}
          onResend={handleResend}
          isResending={isResending}
          disabledResend={disabledResend}
        />
      );
    };

    return <WithValueComponent />;
  },
};

export const LoadingState: Story = {
  render: () => {
    const LoadingStateComponent = () => {
      const [otpValue, setOtpValue] = useState('');
      const [isResending] = useState(true);
      const [disabledResend] = useState(true);

      const handleResend = () => {
        // This won't be called when disabled
      };

      return (
        <OTPVerificationTrigger
          label="Enter OTP Code"
          placeholder="123456"
          buttonText="Sending..."
          phoneNumber="+84123456789"
          isDescription={true}
          value={otpValue}
          onChangeText={setOtpValue}
          onResend={handleResend}
          isResending={isResending}
          disabledResend={disabledResend}
        />
      );
    };

    return <LoadingStateComponent />;
  },
};

export const DisabledResend: Story = {
  render: () => {
    const DisabledResendComponent = () => {
      const [otpValue, setOtpValue] = useState('');
      const [isResending] = useState(false);
      const [disabledResend] = useState(true);

      const handleResend = () => {
        // This won't be called when disabled
      };

      return (
        <OTPVerificationTrigger
          label="Enter OTP Code"
          placeholder="123456"
          buttonText="Resend (60s)"
          phoneNumber="+84123456789"
          isDescription={true}
          value={otpValue}
          onChangeText={setOtpValue}
          onResend={handleResend}
          isResending={isResending}
          disabledResend={disabledResend}
        />
      );
    };

    return <DisabledResendComponent />;
  },
};

export const DifferentPhoneFormats: Story = {
  render: () => (
    <View style={{ gap: 24 }}>
      <OTPVerificationTriggerWithState
        label="US Phone"
        placeholder="123456"
        phoneNumber="+15551234567"
        isDescription={true}
      />
      <OTPVerificationTriggerWithState
        label="UK Phone"
        placeholder="123456"
        phoneNumber="+447700900000"
        isDescription={true}
      />
      <OTPVerificationTriggerWithState
        label="VN Phone"
        placeholder="123456"
        phoneNumber="+84123456789"
        isDescription={true}
      />
    </View>
  ),
};

export const CompleteOTP: Story = {
  render: () => {
    const CompleteOTPComponent = () => {
      const [otpValue, setOtpValue] = useState('123456');
      const [isResending, setIsResending] = useState(false);
      const [disabledResend, setDisabledResend] = useState(false);

      const handleResend = () => {
        setIsResending(true);
        setDisabledResend(true);
        setTimeout(() => {
          setIsResending(false);
          setDisabledResend(false);
        }, 2000);
      };

      return (
        <OTPVerificationTrigger
          label="Enter OTP Code"
          placeholder="123456"
          phoneNumber="+84123456789"
          isDescription={true}
          value={otpValue}
          onChangeText={setOtpValue}
          onResend={handleResend}
          isResending={isResending}
          disabledResend={disabledResend}
        />
      );
    };

    return <CompleteOTPComponent />;
  },
};

export const ShortPhoneNumber: Story = {
  render: args => <OTPVerificationTriggerWithState {...args} />,
  args: {
    label: 'Enter OTP Code',
    placeholder: '123456',
    phoneNumber: '+84123',
    isDescription: true,
  },
};

export const EmptyPhoneNumber: Story = {
  render: args => <OTPVerificationTriggerWithState {...args} />,
  args: {
    label: 'Enter OTP Code',
    placeholder: '123456',
    phoneNumber: '',
    isDescription: true,
  },
};

export const NoPhoneNumber: Story = {
  render: args => <OTPVerificationTriggerWithState {...args} />,
  args: {
    label: 'Enter OTP Code',
    placeholder: '123456',
    isDescription: true,
  },
};

export const LongLabels: Story = {
  render: args => <OTPVerificationTriggerWithState {...args} />,
  args: {
    label: 'Please enter the 6-digit verification code sent to your phone',
    placeholder: 'Enter code here',
    phoneNumber: '+84123456789',
    isDescription: true,
  },
};

export const InteractiveFlow: Story = {
  render: () => {
    const InteractiveFlowComponent = () => {
      const [step] = useState<'input' | 'success'>('input');
      const [otpValue, setOtpValue] = useState('');
      const [isResending, setIsResending] = useState(false);
      const [disabledResend, setDisabledResend] = useState(false);

      const handleResendOTP = () => {
        setIsResending(true);
        setDisabledResend(true);
        // Simulate longer delay for demo
        setTimeout(() => {
          setIsResending(false);
          setDisabledResend(false);
        }, 3000);
      };

      if (step === 'success') {
        return (
          <View style={{ padding: 20, alignItems: 'center' }}>
            <Text style={{ fontSize: 18, color: 'green', marginBottom: 10 }}>
              ✅ Verification Successful!
            </Text>
            <Text style={{ fontSize: 14, color: '#666' }}>OTP: {otpValue}</Text>
          </View>
        );
      }

      return (
        <View style={{ gap: 16 }}>
          <OTPVerificationTrigger
            label="Enter OTP Code"
            placeholder="123456"
            phoneNumber="+84123456789"
            isDescription={true}
            value={otpValue}
            onChangeText={setOtpValue}
            onResend={handleResendOTP}
            isResending={isResending}
            disabledResend={disabledResend}
          />
          <View
            style={{
              padding: 12,
              backgroundColor: '#f0f0f0',
              borderRadius: 8,
              marginTop: 8,
            }}>
            <Text style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>
              Demo: Enter "123456" to simulate successful verification
            </Text>
            <Text style={{ fontSize: 12, color: '#666' }}>
              Current OTP: {otpValue || 'empty'}
            </Text>
          </View>
        </View>
      );
    };

    return <InteractiveFlowComponent />;
  },
};
