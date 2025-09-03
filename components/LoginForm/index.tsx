import { Link, router } from 'expo-router';
import { useRef, useState } from 'react';
import { View, Image } from 'react-native';
import { useForm, Controller } from 'react-hook-form';

// Themes
import { colors } from '@/themes';

// Components
import Button from '@/components/Button';
import Biometric from '@/components/Biometric';
import Hidden from '@/components/icons/Hide';
import Input from '@/components/Input';
import SubHeader from '@/components/SubHeader';
import Show from '@/components/icons/Show';

import TextCustom from '../Text';

// Constants
import { ERROR_MESSAGES, REGEX, ROUTES } from '@/constants';

// Styles
import { styles } from './styles';

interface SignInPayload {
  email: string;
  password: string;
}

interface LoginFormProps {
  onSubmit: (data: SignInPayload) => void;
  isLoading?: boolean;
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

const LoginForm = ({ onSubmit, isLoading }: LoginFormProps) => {
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);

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

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <SubHeader
          title="Sign in"
          showBackButton={false}
          style={styles.subHeader}
        />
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
                placeholder="Phone Number / Email"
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
                        <Hidden color={colors.icon} />
                      ) : (
                        <Show color={colors.icon} />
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
          Forgot your password?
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
          <Biometric />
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
