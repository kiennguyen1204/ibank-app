import { View } from 'react-native';
import { useState } from 'react';
import { useLocalSearchParams, useRouter, useSegments } from 'expo-router';
import { StyleSheet } from 'react-native';
import { Controller, useForm } from 'react-hook-form';

// Constants
import { ERROR_MESSAGES, REGEX, ROUTES } from '@/constants';

// Themes
import { colors } from '@/themes';

// Components
import {
  SubHeader,
  LayoutScreen,
  Button,
  Input,
  Hidden,
  Show,
} from '@/components';

type ChangePasswordPayload = {
  password: string;
  confirmPassword: string;
};

const CHANGE_PASSWORD_VALIDATION_RULES = {
  password: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Password'),
    minLength: { value: 8, message: ERROR_MESSAGES.PASSWORD_TOO_LONG },
    pattern: {
      value: REGEX.PASSWORD,
      message: ERROR_MESSAGES.INVALID_PASSWORD,
    },
  },
};

const REQUIRE_FIELDS = ['password', 'confirmPassword'];

const ChangePasswordScreen = () => {
  const router = useRouter();
  const segments = useSegments();
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] =
    useState<boolean>(false);

  const {
    control,
    clearErrors,
    handleSubmit,
    formState: { dirtyFields, errors },
  } = useForm<ChangePasswordPayload>({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const handleOnChange = (fieldName: keyof ChangePasswordPayload) =>
    clearErrors(fieldName);

  const goBack = () => {
    if (segments.length > 1) router.back();
    else router.replace(ROUTES.FORGOT_PASSWORD);
  };

  const handleTogglePassword = () => setPasswordVisible(!passwordVisible);

  const handleToggleConfirmPassword = () =>
    setConfirmPasswordVisible(!confirmPasswordVisible);

  const onSubmit = () => {
    // TODO: handle later
  };

  const dirtyItems = Object.keys(dirtyFields).filter(
    key => dirtyFields[key as keyof ChangePasswordPayload],
  );

  const enableButton =
    dirtyItems.length === REQUIRE_FIELDS.length && !Object.keys(errors).length;

  const isDisableSubmit = !enableButton;

  return (
    <LayoutScreen accessibilityLabel="Change password screen">
      <View style={styles.container}>
        <SubHeader title="Change password" onBackPress={goBack} />

        <View style={styles.otpWrapper}>
          <Controller
            name="password"
            control={control}
            rules={CHANGE_PASSWORD_VALIDATION_RULES.password}
            render={({
              field: { onChange, value, ...rest },
              fieldState: { error },
            }) => (
              <Input
                {...rest}
                onChangeText={(val: string) => {
                  handleOnChange('password');
                  onChange(val);
                }}
                label="Type your new password"
                aria-label="Password"
                value={value}
                secureTextEntry={!passwordVisible}
                rightIcon={
                  passwordVisible ? (
                    <Hidden color={colors.icon} />
                  ) : (
                    <Show color={colors.icon} />
                  )
                }
                onPressIcon={handleTogglePassword}
                autoCapitalize="none"
                error={error?.message}
                editable
                focusable
              />
            )}
          />

          <View style={styles.confirmPassword}>
            <Controller
              name="confirmPassword"
              control={control}
              rules={CHANGE_PASSWORD_VALIDATION_RULES.password}
              render={({
                field: { onChange, value, ...rest },
                fieldState: { error },
              }) => (
                <Input
                  {...rest}
                  onChangeText={(val: string) => {
                    handleOnChange('password');
                    onChange(val);
                  }}
                  label="Confirm password"
                  aria-label="confirmPassword"
                  value={value}
                  secureTextEntry={!confirmPasswordVisible}
                  rightIcon={
                    confirmPasswordVisible ? (
                      <Hidden color={colors.icon} />
                    ) : (
                      <Show color={colors.icon} />
                    )
                  }
                  onPressIcon={handleToggleConfirmPassword}
                  autoCapitalize="none"
                  error={error?.message}
                  editable
                  focusable
                />
              )}
            />
          </View>

          <Button
            style={styles.btn}
            onPress={handleSubmit(onSubmit)}
            title="Change password"
            disabled={isDisableSubmit}
          />
        </View>
      </View>
    </LayoutScreen>
  );
};

export default ChangePasswordScreen;

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 40,
    backgroundColor: colors.background.changePassword,
    flex: 1,
  },
  otpWrapper: {
    padding: 16,
    backgroundColor: colors.light,
    borderRadius: 15,
    marginTop: 24,
  },

  confirmPassword: {
    marginTop: 20,
  },

  button: {
    marginTop: 24,
  },

  error: {
    marginTop: 12,
    color: colors.error,
  },

  btn: {
    backgroundColor: colors.primary,
    marginBottom: 32,
    marginTop: 40,
  },
});
