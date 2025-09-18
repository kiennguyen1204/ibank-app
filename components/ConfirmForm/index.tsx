import { View } from 'react-native';
import { useState } from 'react';

// Styles
import { styles } from './styles';

// Themes
import { colors } from '@/themes';

// Hooks
import { useFirebasePhoneAuth } from '@/hooks';

// Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import TextCustom from '../Text';
import OTPVerificationTrigger from '../OTPVerificationTrigger';

interface ConfirmFormProps {
  error: string | null;
  isLoading?: boolean;
  cardNumber: string;
  amount: string;
  content: string;
  name: string;
  from: string;
  transactionFee: number;
  onConfirm: (code: string) => void;
  onSentOTP: () => void;
}

const ConfirmForm = ({
  isLoading,
  cardNumber,
  error,
  amount,
  from,
  content,
  name,
  transactionFee,
  onConfirm,
  onSentOTP,
}: ConfirmFormProps) => {
  const { sending } = useFirebasePhoneAuth();

  const [code, setCode] = useState<string>('');

  const handleConfirm = () => {
    onConfirm(code);
  };

  return (
    <View style={styles.container}>
      <TextCustom
        size="sm"
        fontFamily="semiBold"
        color={colors.text.label}
        style={{ marginBottom: 16 }}>
        Confirm transaction information
      </TextCustom>
      <View style={styles.inputWrapper}>
        <Input value={from} label="From" isDisable />
      </View>

      <View style={styles.inputWrapper}>
        <Input value={name} label="To" isDisable />
      </View>

      <View style={styles.inputWrapper}>
        <Input value={cardNumber} label="Card number" isDisable />
      </View>

      <View style={styles.inputWrapper}>
        <Input
          value={`$${transactionFee.toString()}`}
          label="Transaction fee"
          isDisable
        />
      </View>

      <View style={styles.inputWrapper}>
        <Input value={content} label="Content" isDisable />
      </View>

      <View style={styles.inputWrapper}>
        <Input value={amount} label="Amount" isDisable />
      </View>

      <View>
        <OTPVerificationTrigger
          label="Get OTP to verify transaction"
          value={code}
          onResend={onSentOTP}
          onChangeText={setCode}
          disabledResend={sending}
          returnKeyType="done"
          onSubmitEditing={handleConfirm}
        />
        {!!error && (
          <TextCustom size="xs" style={styles.error}>
            {error}
          </TextCustom>
        )}
      </View>

      {/* Button Section */}
      <View style={styles.buttonSection}>
        <Button
          title="Confirm"
          onPress={handleConfirm}
          style={styles.confirmButton}
          isLoading={isLoading}
        />
      </View>
    </View>
  );
};

export default ConfirmForm;
