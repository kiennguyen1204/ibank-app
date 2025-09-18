import { memo } from 'react';
import { View } from 'react-native';

// Styles
import { styles } from './styles';

// Utils
import { maskPhoneNumber } from '@/utils';

// Constants
import { OTP_NUMBER } from '@/constants';

// Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import TextCustom from '../Text';

interface OTPVerificationTriggerProps {
  label: string;
  buttonText?: string;
  placeholder?: string;
  phoneNumber?: string;
  isDescription?: boolean;
  value: string;
  disabledResend?: boolean;
  isResending?: boolean;
  returnKeyType?: 'done' | 'next' | 'go' | 'search' | 'send';
  onSubmitEditing?: () => void;
  onResend: () => void;
  onChangeText: (v: string) => void;
}

const OTPVerificationTrigger = ({
  label,
  buttonText = 'Get OTP',
  placeholder = '',
  phoneNumber,
  isDescription,
  value,
  disabledResend = false,
  isResending = false,
  returnKeyType,
  onSubmitEditing,
  onResend,
  onChangeText,
}: OTPVerificationTriggerProps) => {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.input}>
          <Input
            label={label}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            keyboardType="number-pad"
            maxLength={OTP_NUMBER}
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
            testID="otp-input"
            returnKeyType={returnKeyType}
            onSubmitEditing={onSubmitEditing}
          />
        </View>

        <Button
          size="xl"
          title={buttonText}
          onPress={onResend}
          style={styles.button}
          disabled={disabledResend}
          isLoading={isResending}
          testID="otp-resend"
        />
      </View>

      {isDescription && (
        <>
          {phoneNumber && (
            <TextCustom style={styles.description}>
              We texted you a code to verify your phone number{' '}
              <TextCustom style={styles.phoneNumber}>
                {maskPhoneNumber(phoneNumber)}
              </TextCustom>
            </TextCustom>
          )}

          <TextCustom style={styles.description}>
            This code will expired 10 minutes after this message. If you don't
            get a message.
          </TextCustom>
        </>
      )}
    </>
  );
};

export default memo(OTPVerificationTrigger);
