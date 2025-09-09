export const BIOMETRIC_TYPE_LABELS = {
  FACE: 'Face ID',
  FINGERPRINT: 'Touch ID',
  DEFAULT: 'Biometric',
} as const;

export const BIOMETRIC_TYPES = {
  FACE: 'face',
  FINGERPRINT: 'fingerprint',
} as const;

export type BiometricType =
  | typeof BIOMETRIC_TYPES.FACE
  | typeof BIOMETRIC_TYPES.FINGERPRINT;
