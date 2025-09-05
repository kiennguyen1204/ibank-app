import { View } from 'react-native';
import { useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';

// Styles
import { styles } from './styles';

// Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import TextCustom from '../Text';

// Themes
import { colors } from '@/themes';

// Constants
import { ERROR_MESSAGES } from '@/constants';

interface ConfirmPayload {
  from: string;
  to: string;
  cardNumber: string;
  transactionFee: string;
  content: string;
  amount: string;
  otp: string;
}

interface ConfirmFormProps {
  onConfirm: (data: ConfirmPayload) => void;
  isLoading?: boolean;
}

const REQUIRE_FIELDS = [
  'from',
  'to',
  'cardNumber',
  'transactionFee',
  'content',
  'amount',
  'otp',
];

const CONFIRM_VALIDATION = {
  from: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('From'),
  },
  to: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('To'),
  },
  cardNumber: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Card number'),
    pattern: {
      value: /^\d{16}$/,
      message: ERROR_MESSAGES.FIELD_INVALID('Card number'),
    },
  },
  transactionFee: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Transaction fee'),
    pattern: {
      value: /^\d+(\.\d{1,2})?$/,
      message: ERROR_MESSAGES.FIELD_INVALID('Transaction fee'),
    },
  },
  content: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Content'),
  },
  amount: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Amount'),
    pattern: {
      value: /^\d+(\.\d{1,2})?$/,
      message: ERROR_MESSAGES.FIELD_INVALID('Amount'),
    },
  },
  otp: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('OTP'),
    pattern: {
      value: /^\d{4,6}$/,
      message: ERROR_MESSAGES.INVALID_OTP,
    },
  },
};

const ConfirmForm = ({ onConfirm, isLoading }: ConfirmFormProps) => {
  const {
    control,
    handleSubmit,
    clearErrors,
    formState: { dirtyFields, errors },
  } = useForm<ConfirmPayload>({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: {
      from: '',
      to: '',
      cardNumber: '',
      transactionFee: '',
      content: '',
      amount: '',
      otp: '',
    },
  });

  const handleOnChange = (fieldName: keyof ConfirmPayload) => {
    clearErrors(fieldName);
  };

  const dirtyItems = useMemo(
    () =>
      Object.keys(dirtyFields).filter(
        k => dirtyFields[k as keyof ConfirmPayload],
      ),
    [dirtyFields],
  );

  const enableButton =
    dirtyItems.length === REQUIRE_FIELDS.length && !Object.keys(errors).length;
  const isDisableSubmit = !enableButton;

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
        <Controller
          name="from"
          control={control}
          rules={CONFIRM_VALIDATION.from}
          render={({ field: { value, onChange, onBlur, ...rest } }) => (
            <Input
              {...rest}
              value={value}
              label="From"
              inputStyle={styles.input}
              labelStyle={styles.label}
              onChangeText={(val: string) => {
                handleOnChange('from');
                onChange(val);
              }}
              onBlur={onBlur}
            />
          )}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Controller
          name="to"
          control={control}
          rules={CONFIRM_VALIDATION.to}
          render={({ field: { value, onChange, onBlur, ...rest } }) => (
            <Input
              {...rest}
              value={value}
              label="To"
              inputStyle={styles.input}
              labelStyle={styles.label}
              onChangeText={(val: string) => {
                handleOnChange('to');
                onChange(val);
              }}
              onBlur={onBlur}
            />
          )}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Controller
          name="cardNumber"
          control={control}
          rules={CONFIRM_VALIDATION.cardNumber}
          render={({ field: { value, onChange, onBlur, ...rest } }) => (
            <Input
              {...rest}
              value={value}
              label="Card number"
              inputStyle={styles.input}
              labelStyle={styles.label}
              onChangeText={(val: string) => {
                handleOnChange('cardNumber');
                onChange(val);
              }}
              onBlur={onBlur}
            />
          )}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Controller
          name="transactionFee"
          control={control}
          rules={CONFIRM_VALIDATION.transactionFee}
          render={({ field: { value, onChange, onBlur, ...rest } }) => (
            <Input
              {...rest}
              value={value}
              label="Transaction fee"
              inputStyle={styles.input}
              labelStyle={styles.label}
              onChangeText={(val: string) => {
                handleOnChange('transactionFee');
                onChange(val);
              }}
              onBlur={onBlur}
            />
          )}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Controller
          name="content"
          control={control}
          rules={CONFIRM_VALIDATION.content}
          render={({ field: { value, onChange, onBlur, ...rest } }) => (
            <Input
              {...rest}
              value={value}
              label="Content"
              inputStyle={styles.input}
              labelStyle={styles.label}
              onChangeText={(val: string) => {
                handleOnChange('content');
                onChange(val);
              }}
              onBlur={onBlur}
            />
          )}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Controller
          name="amount"
          control={control}
          rules={CONFIRM_VALIDATION.amount}
          render={({ field: { value, onChange, onBlur, ...rest } }) => (
            <Input
              {...rest}
              value={value}
              label="Amount"
              inputStyle={styles.input}
              labelStyle={styles.label}
              onChangeText={(val: string) => {
                handleOnChange('amount');
                onChange(val);
              }}
              onBlur={onBlur}
            />
          )}
        />
      </View>

      <TextCustom
        style={styles.textOtp}
        size="xs"
        fontFamily="semiBold"
        color={colors.text.label}>
        Get OTP to verify transaction
      </TextCustom>

      <View style={styles.otpRow}>
        <View style={styles.otpInput}>
          <Controller
            name="otp"
            control={control}
            rules={CONFIRM_VALIDATION.otp}
            render={({
              field: { onChange, onBlur, value, ...rest },
              fieldState: { error },
            }) => (
              <Input
                {...rest}
                onChangeText={(val: string) => {
                  handleOnChange('otp');
                  onChange(val.replace(/\D/g, ''));
                }}
                onBlur={onBlur}
                placeholder="OTP"
                aria-label="OTP"
                value={value}
                keyboardType="numeric"
                error={error?.message}
                inputStyle={styles.input}
              />
            )}
          />
        </View>

        <View style={styles.getOtpButtonWrapper}>
          <Button title="Get OTP" style={styles.getOtpButton} />
        </View>
      </View>

      {/* Button Section */}
      <View style={styles.buttonSection}>
        <Button
          title="Confirm"
          onPress={handleSubmit(onConfirm)}
          disabled={isDisableSubmit}
          style={styles.confirmButton}
          isLoading={isLoading}
        />
      </View>
    </View>
  );
};

export default ConfirmForm;
