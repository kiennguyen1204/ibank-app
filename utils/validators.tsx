export const validateCardNumber = (value: string) =>
  value.replace(/\D/g, '').slice(0, 16);
