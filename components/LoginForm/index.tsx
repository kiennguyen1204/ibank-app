import { Link } from 'expo-router';
import { useRef, useState, useEffect } from 'react';
import { View, Image } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import Toast from 'react-native-toast-message';

// Themes
import { colors } from '@/themes';

// Components
import Button from '@/components/Button';
import Biometric from '@/components/Biometric';
import BiometricSetupPrompt from '../BiometricSetupPrompt';
import { HiddenIcon } from '@/components/icons/HideIcon';
import Input from '@/components/Input';
import { ShowIcon } from '@/components/icons/ShowIcon';

import TextCustom from '../Text';

// Constants
import { ERROR_MESSAGES, REGEX, ROUTES, SUCCESS_MESSAGES } from '@/constants';

// Hooks
import { useBiometric } from '@/hooks';

// Services
import { biometricAuthService } from '@/services';

// Styles
import { styles } from './styles';

interface SignInPayload {
  email: string;
  password: string;
}

interface LoginFormProps {
  onSubmit: (data: SignInPayload) => void;
  isLoading?: boolean;
  onBiometricSuccess?: () => void;
}

const REQUIRE_FIELDS = ['email', 'password'];

const SIGN_IN_VALIDATION_RULES = {
  email: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Email'),
    pattern: {
      value: REGEX.EMAIL,
      message: ERROR_MESSAGES.FIELD_INVALID('Email'),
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

const LoginForm = ({
  onSubmit,
  isLoading,
  onBiometricSuccess,
}: LoginFormProps) => {
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const [isBiometricEnabled, setIsBiometricEnabled] = useState<boolean>(false);
  const { capabilities } = useBiometric();

  // Check if biometric is enabled in user settings
  useEffect(() => {
    const checkBiometricStatus = async () => {
      if (capabilities.isAvailable) {
        const isEnabled = await biometricAuthService.isBiometricEnabled();
        setIsBiometricEnabled(isEnabled);
      } else {
        setIsBiometricEnabled(false);
      }
    };

    checkBiometricStatus();
  }, [capabilities.isAvailable]);

  const {
    control,
    handleSubmit,
    clearErrors,
    formState: { dirtyFields, errors },
  } = useForm<SignInPayload>({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleTogglePassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleOnChange = (fieldName: keyof SignInPayload) => {
    clearErrors(fieldName);
  };

  const dirtyItems = Object.keys(dirtyFields).filter(
    key => dirtyFields[key as keyof SignInPayload],
  );

  const enableButton =
    dirtyItems.length === REQUIRE_FIELDS.length && !Object.keys(errors).length;

  const isDisableSubmit = !enableButton;

  const emailInputRef = useRef(null);

  const handleBiometricSuccess = () => {
    if (onBiometricSuccess) {
      onBiometricSuccess();
    } else {
      Toast.show({
        type: 'success',
        text1: SUCCESS_MESSAGES.LOGIN_SUCCESS,
      });
    }
  };

  const handleBiometricError = (error: string) => {
    Toast.show({
      type: 'error',
      text1: 'Biometric Authentication Failed',
      text2: error,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <TextCustom style={styles.subHeader}>Sign in</TextCustom>
      </View>

      <View style={styles.card}>
        <View style={styles.headerContainer}>
          <TextCustom fontFamily="semiBold" size="lg" style={styles.welcome}>
            Welcome Back
          </TextCustom>
          <TextCustom fontFamily="medium" size="sm">
            Hello there, sign in to continue
          </TextCustom>
        </View>
        <View style={styles.lockContainer}>
          <Image source={{ uri: 'illustration' }} style={styles.lockIcon} />
        </View>
        <View style={styles.inputContainer}>
          <Controller
            name="email"
            control={control}
            rules={SIGN_IN_VALIDATION_RULES.email}
            render={({
              field: { onChange, value, ...rest },
              fieldState: { error },
            }) => (
              <Input
                {...rest}
                onChangeText={(value: string) => {
                  handleOnChange('email');
                  onChange(value);
                }}
                placeholder="Phone number / Email"
                aria-label="Email"
                value={value}
                ref={emailInputRef}
                autoCapitalize="none"
                error={error?.message}
                editable
                focusable
                inputStyle={styles.input}
              />
            )}
          />

          {/* Password Input */}
          <View style={styles.passwordContainer}>
            <Controller
              name="password"
              control={control}
              rules={SIGN_IN_VALIDATION_RULES.password}
              render={({
                field: { onChange, onBlur, value, ...rest },
                fieldState: { error },
              }) => (
                <View>
                  <Input
                    {...rest}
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
                  />
                </View>
              )}
            />
          </View>
        </View>
        <Link href={ROUTES.FORGOT_PASSWORD} style={styles.forgotText}>
          Forgot your password ?
        </Link>
        <Button
          style={styles.signInBtn}
          onPress={handleSubmit(onSubmit)}
          title="Sign in"
          isLoading={isLoading}
          disabled={isDisableSubmit}
          textStyle={styles.signInText}
        />
        <View style={styles.fingerprintContainer}>
          {capabilities.isAvailable && isBiometricEnabled ? (
            <Biometric
              autoDetectMode={true}
              onAuthSuccess={handleBiometricSuccess}
              onAuthError={handleBiometricError}
              size={64}
            />
          ) : (
            <BiometricSetupPrompt
              hasHardware={capabilities.hasHardware}
              isEnrolled={capabilities.isEnrolled}
            />
          )}
        </View>
        <View style={styles.signupContainer}>
          <TextCustom size="sm" fontFamily="medium">
            Don't have an account?
          </TextCustom>
          <Link href={ROUTES.REGISTER} style={styles.signupLink}>
            Sign Up
          </Link>
        </View>
      </View>
    </View>
  );
};

export default LoginForm;
