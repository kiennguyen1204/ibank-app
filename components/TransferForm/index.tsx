import { View } from 'react-native';
import { useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';

// Styles
import { styles } from './styles';

// Components
import Input from '@/components/Input';
import Button from '@/components/Button';

interface TransferPayload {
  name: string;
  cardNumber: string;
  amount: string;
  content: string;
}

interface TransferFormProps {
  onSubmit: (data: TransferPayload) => void;
  isLoading?: boolean;
}

const REQUIRE_FIELDS = ['name', 'cardNumber', 'amount', 'content'];

const TRANSFER_VALIDATION = {
  name: { required: 'Name is required' },
  cardNumber: {
    required: 'Card number is required',
    pattern: { value: /^[0-9 ]{12,19}$/, message: 'Invalid card number' },
  },
  amount: {
    required: 'Amount is required',
    pattern: { value: /^\d+(?:\.\d{1,2})?$/, message: 'Invalid amount' },
  },
  content: {
    required: 'Content is required',
  },
};

const TransferForm = ({ onSubmit, isLoading }: TransferFormProps) => {
  const {
    control,
    handleSubmit,
    clearErrors,
    formState: { dirtyFields, errors },
  } = useForm<TransferPayload>({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: { name: '', cardNumber: '', amount: '', content: '' },
  });

  const handleOnChange = (fieldName: keyof TransferPayload) => {
    clearErrors(fieldName);
  };

  const dirtyItems = useMemo(
    () =>
      Object.keys(dirtyFields).filter(
        k => dirtyFields[k as keyof TransferPayload],
      ),
    [dirtyFields],
  );

  const enableButton =
    dirtyItems.length === REQUIRE_FIELDS.length && !Object.keys(errors).length;
  const isDisableSubmit = !enableButton;

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <Controller
          name="name"
          control={control}
          rules={TRANSFER_VALIDATION.name}
          render={({
            field: { onChange, value, ...rest },
            fieldState: { error },
          }) => (
            <Input
              {...rest}
              onChangeText={(val: string) => {
                handleOnChange('name');
                onChange(val);
              }}
              label="Name"
              placeholder="Name"
              aria-label="Name"
              value={value}
              error={error?.message}
              inputStyle={styles.input}
              labelStyle={styles.label}
            />
          )}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Controller
          name="cardNumber"
          control={control}
          rules={TRANSFER_VALIDATION.cardNumber}
          render={({
            field: { onChange, value, ...rest },
            fieldState: { error },
          }) => (
            <Input
              {...rest}
              onChangeText={(val: string) => {
                handleOnChange('cardNumber');
                onChange(val);
              }}
              label="Card number"
              placeholder="Card number"
              aria-label="Card number"
              value={value}
              keyboardType="numeric"
              error={error?.message}
              inputStyle={styles.input}
              labelStyle={styles.label}
            />
          )}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Controller
          name="amount"
          control={control}
          rules={TRANSFER_VALIDATION.amount}
          render={({
            field: { onChange, value, ...rest },
            fieldState: { error },
          }) => (
            <Input
              {...rest}
              onChangeText={(val: string) => {
                const numericValue = val.replace(/[^0-9.]/g, '');
                handleOnChange('amount');
                onChange(numericValue);
              }}
              label="Amount"
              placeholder="$0.00"
              aria-label="Amount"
              value={value ? `$${value}` : ''}
              keyboardType="numeric"
              error={error?.message}
              inputStyle={styles.input}
              labelStyle={styles.label}
            />
          )}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Controller
          name="content"
          control={control}
          rules={TRANSFER_VALIDATION.content}
          render={({
            field: { onChange, value, ...rest },
            fieldState: { error },
          }) => (
            <Input
              {...rest}
              onChangeText={(val: string) => {
                handleOnChange('content');
                onChange(val);
              }}
              label="Content"
              placeholder="Content"
              aria-label="Content"
              value={value}
              error={error?.message}
              inputStyle={styles.input}
              labelStyle={styles.label}
            />
          )}
        />
      </View>

      {/* Button Section */}
      <View style={styles.buttonSection}>
        <Button
          title="Confirm"
          onPress={handleSubmit(onSubmit)}
          disabled={isDisableSubmit}
          style={styles.confirmButton}
          isLoading={isLoading}
        />
      </View>
    </View>
  );
};

export default TransferForm;
