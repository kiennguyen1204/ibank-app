import { Link, router } from 'expo-router';
import { useRef, useState } from 'react';
import { View, Image } from 'react-native';
import { useForm, Controller } from 'react-hook-form';

// Themes
import { colors } from '@/themes';

// Components
import FingerprintIcon from '@/components/icons/FingerprintIcon';
import Button from '@/components/Button';
import Hidden from '@/components/icons/Hide';
import Input from '@/components/Input';
import Show from '@/components/icons/Show';
import SubHeader from '@/components/SubHeader';
import TextCustom from '../Text';

// Constants
import { ERROR_MESSAGES, REGEX, ROUTES } from '@/constants';

// Styles
import { styles } from './styles';

interface SignInPayload {
  username: string;
  password: string;
}

interface LoginFormProps {
  onSubmit: (data: SignInPayload) => void;
  isLoading?: boolean;
}

const REQUIRE_FIELDS = ['username', 'password'];

const SIGN_IN_VALIDATION_RULES = {
  username: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Username'),
    pattern: {
      value: REGEX.USERNAME,
      message: ERROR_MESSAGES.FIELD_INVALID('Username'),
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
      username: '',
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

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <SubHeader
          title="Sign in"
          onBackPress={handleBack}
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
            name="username"
            control={control}
            rules={SIGN_IN_VALIDATION_RULES.username}
            render={({
              field: { onChange, value, ...rest },
              fieldState: { error },
            }) => (
              <Input
                {...rest}
                onChangeText={(value: string) => {
                  handleOnChange('username');
                  onChange(value);
                }}
                placeholder="Phone Number / Username"
                aria-label="Username"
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
          <FingerprintIcon style={{ width: 64, height: 64 }} />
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
