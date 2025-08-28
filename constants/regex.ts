export const REGEX = {
  USERNAME: /^[a-z][a-z0-9_]{2,14}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9])(?=.{8,32})/,
};
