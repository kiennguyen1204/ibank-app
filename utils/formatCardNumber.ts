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
