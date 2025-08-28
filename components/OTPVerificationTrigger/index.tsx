import { memo } from 'react';
import { View } from 'react-native';

// Styles
import { styles } from './styles';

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
  onSubmit: () => void;
}

const OTPVerificationTrigger = ({
  label,
  buttonText = 'Get OTP',
  placeholder = '',
  phoneNumber,
  isDescription,
  onSubmit,
}: OTPVerificationTriggerProps) => {
  const handleSubmit = () => {
    // TODO: handle later
    onSubmit();
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.input}>
          <Input label={label} placeholder={placeholder} />
        </View>

        <Button
          size="xl"
          title={buttonText}
          onPress={handleSubmit}
          style={styles.button}
        />
      </View>

      {isDescription && (
        <>
          {phoneNumber && (
            <TextCustom style={styles.description}>
              We texted you a code to verify your phone number{' '}
              <TextCustom style={styles.phoneNumber}>{phoneNumber}</TextCustom>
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
