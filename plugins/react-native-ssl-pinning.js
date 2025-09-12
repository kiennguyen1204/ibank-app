const { withDangerousMod } = require('@expo/config-plugins');

module.exports = function withSSLPinning(config) {
  // Add for Android
  config = withDangerousMod(config, [
    'android',
    async config => {
      // This plugin is mainly for configuration tracking
      // The actual SSL pinning implementation will be done natively
      return config;
    },
  ]);

  // Add for iOS (for future implementation)
  config = withDangerousMod(config, [
    'ios',
    async config => {
      // iOS SSL pinning will be implemented with TrustKit
      return config;
    },
  ]);

  return config;
};
