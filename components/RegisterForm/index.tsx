import { Link, router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { View, Image } from 'react-native';
import CheckBox from 'expo-checkbox';
import { useForm, Controller } from 'react-hook-form';

// Themes
import { colors } from '@/themes';

// Components
import Button from '@/components/Button';
import { HiddenIcon } from '@/components/icons/HideIcon';
import Input from '@/components/Input';
import SubHeader from '@/components/SubHeader';
import { ShowIcon } from '@/components/icons/ShowIcon';

import TextCustom from '@/components/Text';

// Constants
import { ERROR_MESSAGES, MAX_PHONE_NUMBER, REGEX, ROUTES } from '@/constants';

// Styles
import { styles } from './styles';

// Utils
import { formatVNPhoneDisplay } from '@/utils';

// Hooks
import { useCheckPhoneExists } from '@/hooks';

interface RegisterPayload {
  email: string;
  name: string;
  phone: string;
  password: string;
  agreeTerms: boolean;
}

interface RegisterFormProps {
  onSubmit: (data: RegisterPayload) => void;
  isLoading?: boolean;
}

const REQUIRE_FIELDS = ['email', 'name', 'phone', 'password', 'agreeTerms'];

const SIGN_UP_VALIDATION_RULES = {
  email: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Email'),
    pattern: {
      value: REGEX.EMAIL,
      message: ERROR_MESSAGES.FIELD_INVALID('Email'),
    },
  },
  name: { required: ERROR_MESSAGES.FIELD_REQUIRED('Your name') },
  phone: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Phone number'),
    validate: {
      tenDigits: (v: string) =>
        v.replace(/^\(\+84\)\s?/, '').replace(/\D/g, '').length === 10 ||
        ERROR_MESSAGES.FIELD_INVALID('Phone number'),
    },
  },
  password: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Password'),
    minLength: { value: 8, message: ERROR_MESSAGES.PASSWORD_TOO_LONG },
    pattern: {
      value: REGEX.PASSWORD,
      message: ERROR_MESSAGES.INVALID_PASSWORD,
    },
  },
};

const RegisterForm = ({ onSubmit, isLoading }: RegisterFormProps) => {
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const [phoneExists, setPhoneExists] = useState<boolean>(false);

  const {
    control,
    handleSubmit,
    clearErrors,
    setError,
    formState: { dirtyFields, errors },
  } = useForm<RegisterPayload>({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: {
      email: '',
      name: '',
      phone: formatVNPhoneDisplay(''),
      password: '',
      agreeTerms: false,
    },
  });

  const phoneTimeoutRef = useRef<number | null>(null);

  const { checkPhone } = useCheckPhoneExists();

  const handlePhoneChange = useCallback(
    async (value: string) => {
      if (
        !value ||
        value.replace(/^\(\+84\)\s?/, '').replace(/\D/g, '').length < 10
      ) {
        return;
      }

      const phoneToCheck = value;
      phoneTimeoutRef.current = setTimeout(async () => {
        try {
          const { exists } = await checkPhone(phoneToCheck);

          if (exists) {
            setPhoneExists(true);
            setError(
              'phone',
              {
                type: 'manual',
                message: ERROR_MESSAGES.EXISTS_PHONE,
              },
              { shouldFocus: false },
            );
          } else {
            setPhoneExists(false);
            clearErrors('phone');
          }
        } catch (error) {
          console.error('Error checking phone:', error);
        }
      }, 500);
    },
    [checkPhone, setError, clearErrors],
  );

  const handleTogglePassword = () => setPasswordVisible(!passwordVisible);

  const handleOnChange = (fieldName: keyof RegisterPayload) => {
    if (fieldName === 'phone' && phoneExists) {
      return;
    }
    clearErrors(fieldName);
  };

  const dirtyItems = Object.keys(dirtyFields).filter(
    key => dirtyFields[key as keyof RegisterPayload],
  );

  const enableButton =
    dirtyItems.length === REQUIRE_FIELDS.length &&
    !Object.keys(errors).length &&
    !phoneExists;

  const isDisableSubmit = !enableButton || isLoading;

  const nameInputRef = useRef(null);

  const handleBack = () => router.back();

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <SubHeader
          title="Sign up"
          onBackPress={handleBack}
          style={styles.subHeader}
          titleColor={colors.light}
        />
      </View>

      <View style={styles.card}>
        <View style={styles.headerContainer}>
          <TextCustom fontFamily="semiBold" size="lg" style={styles.welcome}>
            Welcome to iBank,
          </TextCustom>
          <TextCustom fontFamily="medium" size="sm">
            Hello there, create New account
          </TextCustom>
        </View>

        <View style={styles.lockContainer}>
          <Image
            source={{ uri: 'illustration_mobile' }}
            style={styles.lockIcon}
          />
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Controller
              name="email"
              control={control}
              rules={SIGN_UP_VALIDATION_RULES.email}
              render={({
                field: { onChange, value, ...rest },
                fieldState: { error },
              }) => (
                <Input
                  {...rest}
                  onChangeText={(val: string) => {
                    handleOnChange('email');
                    onChange(val);
                  }}
                  label="Email"
                  placeholder="Email"
                  aria-label="Email"
                  value={value}
                  autoCapitalize="none"
                  error={error?.message}
                  editable
                  focusable
                  inputStyle={styles.input}
                  labelStyle={styles.label}
                />
              )}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Controller
              name="name"
              control={control}
              rules={SIGN_UP_VALIDATION_RULES.name}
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
                  label="Your name"
                  placeholder="Your name"
                  aria-label="Your name"
                  value={value}
                  ref={nameInputRef}
                  error={error?.message}
                  inputStyle={styles.input}
                  labelStyle={styles.label}
                />
              )}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Controller
              name="phone"
              control={control}
              rules={SIGN_UP_VALIDATION_RULES.phone}
              render={({
                field: { onChange, value, ...rest },
                fieldState: { error },
              }) => (
                <Input
                  {...rest}
                  onChangeText={(v: string) => {
                    const formattedValue = formatVNPhoneDisplay(v);
                    onChange(formattedValue);
                    handlePhoneChange(formattedValue);
                  }}
                  onBlur={() => {
                    if (!phoneExists) {
                      rest.onBlur?.();
                    }
                  }}
                  label="Phone number"
                  maxLength={MAX_PHONE_NUMBER}
                  placeholder="Phone number"
                  aria-label="Phone number"
                  value={value}
                  keyboardType="phone-pad"
                  error={error?.message}
                  inputStyle={styles.input}
                  labelStyle={styles.label}
                />
              )}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Controller
              name="password"
              control={control}
              rules={SIGN_UP_VALIDATION_RULES.password}
              render={({
                field: { onChange, onBlur, value, ...rest },
                fieldState: { error },
              }) => (
                <Input
                  {...rest}
                  label="Password"
                  placeholder="Password"
                  aria-label="Password"
                  secureTextEntry={!passwordVisible}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  autoCapitalize="none"
                  error={error?.message}
                  rightIcon={
                    passwordVisible ? (
                      <HiddenIcon color={colors.icon} />
                    ) : (
                      <ShowIcon color={colors.icon} />
                    )
                  }
                  onPressIcon={handleTogglePassword}
                  inputStyle={styles.input}
                  labelStyle={styles.label}
                />
              )}
            />
          </View>
        </View>

        <View style={styles.termsRow}>
          <Controller
            name="agreeTerms"
            control={control}
            render={({ field: { onChange, value } }) => (
              <CheckBox
                style={styles.termsCheckbox}
                value={value}
                onValueChange={val => {
                  handleOnChange('agreeTerms');
                  onChange(val);
                }}
                color={value ? colors.primary : colors.border.input}
              />
            )}
          />
          <View style={styles.termsInner}>
            <TextCustom size="sm" style={styles.termsText}>
              By creating an account your aggree to our{' '}
            </TextCustom>
            <Link href={ROUTES.ONBOARDING} style={styles.termsLink}>
              Term and Conditions
            </Link>
          </View>
        </View>

        <Button
          style={styles.signUpBtn}
          onPress={handleSubmit(onSubmit)}
          title="Sign up"
          isLoading={isLoading}
          disabled={isDisableSubmit}
          textStyle={styles.signInText}
        />

        <View style={styles.signupContainer}>
          <TextCustom size="sm" fontFamily="medium">
            Have an account?
          </TextCustom>
          <Link href={ROUTES.LOGIN} style={styles.signupLink}>
            Sign In
          </Link>
        </View>
      </View>
    </View>
  );
};

export default RegisterForm;
