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
