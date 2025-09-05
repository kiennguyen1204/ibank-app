export const generateCardNumber = () => {
  let cardNumber = '';
  for (let i = 0; i < 16; i++) {
    cardNumber += Math.floor(Math.random() * 10).toString();
  }
  return cardNumber;
};

export const formatCardNumber = (number: string) => {
  const digits = number.replace(/\D/g, '');
  if (digits.length !== 16) return digits;
  const firstFour = digits.slice(0, 4);
  const middleEight = '**** ****';
  const lastFour = digits.slice(-4);
  return `${firstFour} ${middleEight} ${lastFour}`.trim();
};

export const formatVNPhoneDisplay = (raw: string) => {
  const digits = raw
    .replace(/^\(\+84\)\s?/, '')
    .replace(/\D/g, '')
    .slice(0, 10);
  return `(+84) ${digits}`;
};

export const maskPhoneNumber = (phone: string): string => {
  if (!phone) return '';

  const prefixMatch = phone.match(/^\(\+84\)/);
  const prefix = prefixMatch ? prefixMatch[0] : '';

  const numberPart = phone.replace(/^\(\+84\)\s*/, '');

  if (numberPart.length <= 3) return `${prefix} ${numberPart}`;

  const visiblePart = numberPart.slice(0, -3);
  return `${prefix} ${visiblePart}xxx`;
};

export const toE164FromVN = (input: string) => {
  let digits = input.replace(/\D/g, '');

  if (digits.startsWith('840')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('84')) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  // Ensure the number has exactly 9 digits after removing prefixes
  const formatted = digits.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');

  return `+84 ${formatted}`;
};
