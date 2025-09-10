import { View } from 'react-native';
import { useState } from 'react';
import { useLocalSearchParams, useRouter, useSegments } from 'expo-router';
import { StyleSheet } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import Toast from 'react-native-toast-message';

// Constants
import { ERROR_MESSAGES, REGEX, ROUTES, SUCCESS_MESSAGES } from '@/constants';

// Themes
import { colors } from '@/themes';

// Hooks
import { useChangePassword, useCheckPhoneExists } from '@/hooks';

// Components
import SubHeader from '@/components/SubHeader';
import LayoutScreen from '@/components/LayoutScreen';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { HideIcon } from '@/components/icons/HideIcon';
import { ShowIcon } from '@/components/icons/ShowIcon';
import ScreenCaptureHandler from '@/components/ScreenCaptureHandler';

type ChangePasswordPayload = {
  password: string;
  confirmPassword: string;
};

const REQUIRE_FIELDS = ['password', 'confirmPassword'];

const ChangePasswordScreen = () => {
  const router = useRouter();
  const segments = useSegments();
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] =
    useState<boolean>(false);

  const { checkPhone } = useCheckPhoneExists();
  const { mutateAsync: changePassword } = useChangePassword();

  const {
    control,
    clearErrors,
    watch,
    setError,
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

  const handleChangePasswordSuccess = () => {
    Toast.show({
      type: 'success',
      text1: SUCCESS_MESSAGES.CHANGE_PASSWORD_SUCCESS,
    });

    router.replace(ROUTES.CHANGE_PASSWORD_SUCCESS);
  };

  const handleChangePasswordError = (error: string) => {
    Toast.show({
      type: 'error',
      text1: error,
    });
  };

  const onSubmit = async (data: ChangePasswordPayload) => {
    const { password } = data;

    const { user } = await checkPhone(phone);

    const { id = '' } = user ?? {};

    changePassword(
      { password, userId: id },
      {
        onSuccess: handleChangePasswordSuccess,
        onError: (error: Error) => handleChangePasswordError(error.message),
      },
    );
  };

  const dirtyItems = Object.keys(dirtyFields).filter(
    key => dirtyFields[key as keyof ChangePasswordPayload],
  );

  const enableButton =
    dirtyItems.length === REQUIRE_FIELDS.length && !Object.keys(errors).length;

  const isDisableSubmit = !enableButton;

  return (
    <LayoutScreen accessibilityLabel="Change password screen">
      <ScreenCaptureHandler style={{ flex: 1 }}>
        <View style={styles.container}>
          <SubHeader title="Change password" onBackPress={goBack} />

          <View style={styles.otpWrapper}>
            <Controller
              name="password"
              control={control}
              rules={{
                required: ERROR_MESSAGES.FIELD_REQUIRED('Password'),
                minLength: {
                  value: 8,
                  message: ERROR_MESSAGES.PASSWORD_TOO_LONG,
                },
                pattern: {
                  value: REGEX.PASSWORD,
                  message: ERROR_MESSAGES.INVALID_PASSWORD,
                },
                validate: (value: string) => {
                  const confirm = watch('confirmPassword');

                  if (confirm && confirm !== value) {
                    setError('confirmPassword', {
                      type: 'manual',
                      message: ERROR_MESSAGES.PASSWORD_NOT_MATCH,
                    });

                    return true;
                  } else {
                    clearErrors('confirmPassword');

                    return true;
                  }
                },
              }}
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
                      <HideIcon color={colors.icon} />
                    ) : (
                      <ShowIcon color={colors.icon} />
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
                rules={{
                  required: ERROR_MESSAGES.FIELD_REQUIRED('Confirm Password'),
                  validate: (value: string) => {
                    if (watch('password') !== value)
                      return ERROR_MESSAGES.PASSWORD_NOT_MATCH;
                  },
                }}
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
                        <HideIcon color={colors.icon} />
                      ) : (
                        <ShowIcon color={colors.icon} />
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
      </ScreenCaptureHandler>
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
