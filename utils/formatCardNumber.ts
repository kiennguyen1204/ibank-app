export const formatCardNumber = (number: string) => {
  const digits = number.replace(/\D/g, '');
  if (digits.length !== 18) return digits;
  const firstFive = digits.slice(0, 5);
  const middleEight = '**** ****';
  const lastFive = digits.slice(-5);
  return `${firstFive} ${middleEight} ${lastFive}`.trim();
};
