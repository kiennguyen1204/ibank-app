export const ERROR_MESSAGES = {
  FIELD_REQUIRED: (fieldName: string) => `${fieldName} is required.`,
  FIELD_INVALID: (fieldName: string) => `Invalid format of ${fieldName}.`,
  INVALID_PASSWORD:
    'Password must be between 8 and 32 characters, and contain at least one lowercase letter, one uppercase letter, one digit, and one special character.',
  PASSWORD_NOT_MATCH: 'Password and Confirm Password do not match.',
  PASSWORD_TOO_LONG: 'Password must be less than 8 characters.',
  REQUEST: 'Request failed. Please try again later.',
  SERVER_ERROR: 'Server error. Please try again later.',
  LOGIN_FAILED: 'Login Failed. Please check your credentials.',
  SIGNUP_FAILED: 'Sign up failed. Please try again later.',
  USERNAME_EMAIL_TAKEN:
    'Username or password is already taken. Please choose a different one.',
  AUTHENTICATION_FAILED: 'Authentication failed. Please try again.',
  EXISTS_PHONE: 'Phone number already exists. Please use a different one.',
  INVALID_OTP: 'OTP must be 4-6 digits.',
  OTP_NOT_FOUND: 'OTP session not found. Please request a new code.',
  NO_CARD_FOUND: 'No card found. Please add a card to continue.',
  CARD_NUMBER_INVALID: 'Invalid card number.',
  AMOUNT_TRANSFER_INVALID: 'Insufficient funds. Please enter a smaller amount.',
  CARD_NUMBER_LIMIT: 'Card number must be exactly 16 digits',
};

export const SUCCESS_MESSAGES = {
  CHECKOUT_SUCCESS: 'Checkout completed successfully!',
  ADD_TO_CART: 'Item added to cart successfully.',
  REMOVE_FROM_CART: 'Item removed from cart successfully.',
  LOGIN_SUCCESS: 'Login Successful! Welcome back!',
  REGISTER_SUCCESS: 'Registration Successful! Welcome to the community!',
  EDIT_PROFILE_SUCCESS: 'Profile updated successfully!',
  UPDATE_CART_QUANTITY: 'Cart quantity updated successfully.',
  CHANGE_PASSWORD_SUCCESS: 'User change password successfully.',
};

export const SERVER_ERROR_MESSAGES: Record<number, string> = {
  400: 'Bad Request: Please check your input.',
  401: 'Unauthorized: Please log in again.',
  403: "Forbidden: You don't have permission to perform this action.",
  404: 'Not Found: The requested resource does not exist.',
  500: 'Internal Server Error: Something went wrong on our end.',
};

export const BIOMETRIC_MESSAGES = {
  BIOMETRIC_NOT_SUPPORTED_TITLE: 'Biometric Not Supported',
  BIOMETRIC_NOT_SUPPORTED_MESSAGE:
    'Your device does not support biometric authentication.',
  SETUP_BIOMETRIC_TITLE: 'Setup Biometric Authentication',
  SETUP_BIOMETRIC_MESSAGE:
    'To use biometric login, please add your fingerprint or face unlock in device Settings.\n\nGo to: Settings > Security > Fingerprint',
  CANCEL: 'Cancel',
  OPEN_SETTINGS: 'Open Settings',
  ERROR_TITLE: 'Error',
  ERROR_OPEN_SETTINGS:
    'Could not open settings. Please navigate manually to Settings > Security > Fingerprint',
  OK: 'OK',
  BIOMETRIC_NOT_SUPPORTED_TEXT:
    'Biometric authentication not supported on this device',
  SETUP_FINGERPRINT_TEXT: 'Setup Fingerprint/Face Unlock for Quick Login',
  TAP_TO_CONFIGURE: 'Tap to configure biometric authentication',
  SUCCESS_TITLE: 'Success',
  AUTH_ENABLED_SUCCESS: (type: string) =>
    `${type} authentication enabled successfully.`,
  AUTH_FAILED_TITLE: 'Authentication Failed',
  AUTH_FAILED_MESSAGE: 'Please try again.',
  BIOMETRIC_AUTH_FAILED: 'Biometric Authentication Failed',
  AUTH_ERROR_TITLE: 'Authentication Error',
  UNKNOWN_ERROR: 'Unknown error',
  NOT_AVAILABLE_TITLE: 'Not Available',
  NOT_AVAILABLE_MESSAGE:
    'Biometric authentication is not available on this device.',
  DISABLED_TITLE: 'Disabled',
  AUTH_DISABLED_MESSAGE: (type: string) =>
    `${type} authentication has been disabled.`,
  CHECKING_CAPABILITIES: 'Checking biometric capabilities...',
  NO_HARDWARE_TEXT: 'This device does not support biometric authentication.',
  NO_ENROLLED_TEXT: (type: string) =>
    `No biometric data is enrolled on this device. Please set up ${type} in your device settings.`,
  AVAILABLE_TEXT: (type: string) => `${type} is available on this device.`,
  SETTING_TITLE: 'Setting',
  BIOMETRIC_LABEL: 'Biometric',
  ENABLE_SWITCH_LABEL: (type: string) => `Enable ${type} for login`,
  HOW_IT_WORKS_TITLE: 'How it works:',
  HOW_IT_WORKS_1: (type: string) =>
    `• When enabled, you can use ${type} to quickly sign in to your account`,
  HOW_IT_WORKS_2:
    '• Your biometric data stays secure on your device and is never shared',
  HOW_IT_WORKS_3: '• You can still use your password to sign in at any time',
  FACE_ID_LABEL: 'Face ID',
  TOUCH_ID_LABEL: 'Touch ID',
  AUTH_ERROR_OCCURRED: 'Authentication error occurred',
  AUTHENTICATE_WITH: (type: string) => `Authenticate with ${type}`,
};

export const GENERAL_MESSAGES = {
  FORGOT_PASSWORD_TITLE: 'Forgot password',
  FORGOT_PASSWORD_TEXT: 'We texted you a code to verify your phone number',
  TYPE_A_CODE: 'Type a code',
  RESEND: 'Resend',
  CHANGE_PASSWORD: 'Change password',
  TYPE_NEW_PASSWORD: 'Type your new password',
  CONFIRM_PASSWORD: 'Confirm password',
  CHANGE_PASSWORD_SUCCESS_TITLE: 'Change password successfully!',
  CHANGE_PASSWORD_SUCCESS_DESC:
    'You have successfully change password. Please use the new password when Sign in.',
  OK: 'Ok',
};
