import { View } from 'react-native';

// Styles
import { styles } from './styles';

// Themes
import { colors } from '@/themes';

// Constants
import { TRANSACTION_FREE } from '@/constants';

// Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import TextCustom from '../Text';
import OTPVerificationTrigger from '../OTPVerificationTrigger';

interface ConfirmFormProps {
  onConfirm: () => void;
  isLoading?: boolean;
  cardNumber: string;
  amount: string;
  content: string;
  name: string;
  from: string;
}

const ConfirmForm = ({
  onConfirm,
  isLoading,
  cardNumber,
  amount,
  from,
  content,
  name,
}: ConfirmFormProps) => {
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
          value={`$${TRANSACTION_FREE.toString()}`}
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
          // TODO: handle later
          value=""
          onResend={() => null}
          onChangeText={() => null}
        />
      </View>

      {/* Button Section */}
      <View style={styles.buttonSection}>
        <Button
          title="Confirm"
          onPress={onConfirm}
          style={styles.confirmButton}
          isLoading={isLoading}
        />
      </View>
    </View>
  );
};

export default ConfirmForm;
