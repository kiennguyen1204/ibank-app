import { View } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { StyleSheet } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import Toast from 'react-native-toast-message';

// Constants
import { ERROR_MESSAGES, MAX_PHONE_NUMBER, ROUTES } from '@/constants';

// Utils
import { formatVNPhoneDisplay } from '@/utils';

// Hooks
import { useCheckPhoneExists } from '@/hooks';

// Themes
import { colors } from '@/themes';

// Components
import {
  SubHeader,
  LayoutScreen,
  Button,
  Input,
  TextCustom,
  ScreenCaptureHandler,
} from '@/components';

type ForgotPasswordPayload = {
  phone: string;
};

const FORGOT_PASSWORD_VALIDATION_RULES = {
  phone: {
    required: ERROR_MESSAGES.FIELD_REQUIRED('Phone number'),
    validate: {
      tenDigits: (v: string) =>
        v.replace(/^\(\+84\)\s?/, '').replace(/\D/g, '').length === 10 ||
        ERROR_MESSAGES.FIELD_INVALID('Phone number'),
    },
  },
};

const REQUIRE_FIELDS = ['phone'];

const ForgotPasswordScreen = () => {
  const router = useRouter();
  const segments = useSegments();

  const { checkPhone, isLoading } = useCheckPhoneExists();

  const {
    control,
    clearErrors,
    handleSubmit,
    formState: { dirtyFields, errors },
  } = useForm<ForgotPasswordPayload>({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: {
      phone: formatVNPhoneDisplay(''),
    },
  });

  const goBack = () => {
    if (segments.length > 1) router.back();
    else router.replace(ROUTES.FORGOT_PASSWORD);
  };

  const handleSentOTP = async (data: ForgotPasswordPayload) => {
    const { phone } = data;
    const { exists } = await checkPhone(phone);

    if (exists) {
      router.push({
        pathname: ROUTES.FORGOT_PASSWORD_OTP,
        params: { phone },
      });
    } else {
      Toast.show({
        type: 'error',
        text1: ERROR_MESSAGES.EXISTS_PHONE,
      });
    }
  };

  const handleOnChange = (fieldName: keyof ForgotPasswordPayload) =>
    clearErrors(fieldName);

  const dirtyItems = Object.keys(dirtyFields).filter(
    k => dirtyFields[k as keyof ForgotPasswordPayload],
  );
  const enableButton =
    dirtyItems.length === REQUIRE_FIELDS.length && !Object.keys(errors).length;
  const isDisableSubmit = !enableButton;

  return (
    <LayoutScreen accessibilityLabel="Login screen">
      <ScreenCaptureHandler style={{ flex: 1 }}>
        <View style={styles.container}>
          <SubHeader title="Forgot password" onBackPress={goBack} />

          <View style={styles.formWrapper}>
            <Controller
              name="phone"
              control={control}
              rules={FORGOT_PASSWORD_VALIDATION_RULES.phone}
              render={({
                field: { onChange, value, ...rest },
                fieldState: { error },
              }) => (
                <Input
                  {...rest}
                  value={value}
                  label="Type your phone number"
                  placeholder="Phone number"
                  accessibilityLabel="Phone number"
                  keyboardType="number-pad"
                  maxLength={MAX_PHONE_NUMBER}
                  onChangeText={(v: string) => {
                    handleOnChange('phone');
                    onChange(formatVNPhoneDisplay(v));
                  }}
                  error={error?.message}
                />
              )}
            />

            <TextCustom style={styles.text}>
              We texted you a code to verify your phone number
            </TextCustom>

            <Button
              title="Sent"
              style={styles.button}
              disabled={isDisableSubmit}
              isLoading={isLoading}
              onPress={handleSubmit(handleSentOTP)}
            />
          </View>
        </View>
      </ScreenCaptureHandler>
    </LayoutScreen>
  );
};

export default ForgotPasswordScreen;

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 40,
    backgroundColor: colors.background.changePassword,
    flex: 1,
  },

  formWrapper: {
    padding: 16,
    backgroundColor: colors.light,
    borderRadius: 15,
    marginTop: 24,
  },

  text: {
    fontSize: 14,
    marginTop: 24,
  },

  button: {
    marginTop: 32,
  },
});
