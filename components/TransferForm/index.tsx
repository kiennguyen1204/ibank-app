import { View } from 'react-native';
import { useEffect, useMemo, useState, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { TextInput } from 'react-native';

// Styles
import { styles } from './styles';

// Utils
import { validateCardNumber } from '@/utils';

// Hooks
import { useGetCardByCardNumber } from '@/hooks';

// Constants
import { ERROR_MESSAGES } from '@/constants';

// Components
import Button from '@/components/Button';
import Input from '@/components/Input';

export interface TransferPayload {
  name: string;
  cardNumber: string;
  amount: string;
  content: string;
}

interface TransferFormProps {
  isLoading?: boolean;
  balance: number;
  isResetOnMount?: boolean;
  onSubmit: (data: TransferPayload) => void;
}

const FORM_DEFAULT_VALUES = {
  name: '',
  cardNumber: '',
  amount: '',
  content: '',
};
const REQUIRE_FIELDS = ['cardNumber', 'amount', 'content'];

const TransferForm = ({
  isLoading,
  balance,
  isResetOnMount,
  onSubmit,
}: TransferFormProps) => {
  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    reset,
    formState: { dirtyFields, errors },
  } = useForm<TransferPayload>({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: FORM_DEFAULT_VALUES,
  });

  useEffect(() => {
    isResetOnMount && reset(FORM_DEFAULT_VALUES);
  }, [isResetOnMount]);

  const [cardNameExist, setNameCardExits] = useState<string>('');

  const cardNumberInputRef = useRef<TextInput>(null);
  const amountInputRef = useRef<TextInput>(null);
  const contentInputRef = useRef<TextInput>(null);

  const { mutateAsync: getCardByCardNumber, isPending } =
    useGetCardByCardNumber();

  const handleOnChange = (fieldName: keyof TransferPayload) => {
    clearErrors(fieldName);
  };

  const TRANSFER_VALIDATION = {
    cardNumber: {
      required: ERROR_MESSAGES.FIELD_REQUIRED('Card Number'),
      pattern: {
        value: /^[0-9]{16}$/,
        message: ERROR_MESSAGES.CARD_NUMBER_INVALID,
      },
    },
    amount: {
      required: ERROR_MESSAGES.FIELD_REQUIRED('Amount'),
      validate: (val: string) => {
        const numericValue = parseFloat(val);

        if (numericValue > balance) {
          return ERROR_MESSAGES.AMOUNT_TRANSFER_INVALID;
        }

        return true;
      },
    },
    content: {
      required: ERROR_MESSAGES.FIELD_REQUIRED('Content'),
    },
  };

  const onConfirmTransfer = (data: TransferPayload) => {
    onSubmit({ ...data, name: cardNameExist });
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
  const isDisableSubmit = !enableButton || !cardNameExist;

  const handleChangeCardNumber = async (val: string) => {
    const cardItem = await getCardByCardNumber(val);

    if (cardItem) {
      setNameCardExits(cardItem.name);
    } else {
      setNameCardExits('');
      setError('cardNumber', {
        type: 'manual',
        message: ERROR_MESSAGES.CARD_NUMBER_INVALID,
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <Controller
          name="cardNumber"
          control={control}
          rules={TRANSFER_VALIDATION.cardNumber}
          render={({
            field: { onChange, value, onBlur, ...rest },
            fieldState: { error },
          }) => (
            <Input
              {...rest}
              onChangeText={(val: string) => {
                handleOnChange('cardNumber');
                onChange(validateCardNumber(val));
              }}
              onBlur={() => {
                onBlur();
                handleChangeCardNumber(value);
              }}
              label="Card number"
              placeholder="Card number"
              aria-label="Card number"
              value={value}
              keyboardType="numeric"
              error={error?.message}
              ref={cardNumberInputRef}
              returnKeyType="next"
              onSubmitEditing={() => amountInputRef.current?.focus()}
            />
          )}
        />
      </View>

      {cardNameExist && (
        <View style={styles.inputWrapper}>
          <Input
            placeholder="Name"
            aria-label="Name"
            isDisable
            value={cardNameExist}
            label="Name"
          />
        </View>
      )}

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
              ref={amountInputRef}
              returnKeyType="next"
              onSubmitEditing={() => contentInputRef.current?.focus()}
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
              ref={contentInputRef}
              returnKeyType="done"
              onSubmitEditing={handleSubmit(onConfirmTransfer)}
            />
          )}
        />
      </View>

      {/* Button Section */}
      <View style={styles.buttonSection}>
        <Button
          title="Confirm"
          onPress={handleSubmit(onConfirmTransfer)}
          disabled={isDisableSubmit}
          style={styles.confirmButton}
          isLoading={isLoading || isPending}
        />
      </View>
    </View>
  );
};

export default TransferForm;
