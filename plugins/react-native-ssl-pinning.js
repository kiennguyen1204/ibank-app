const { withDangerousMod, withPlugins } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const withReactNativeSSLPinning = config => {
  return withDangerousMod(config, [
    'android',
    async config => {
      const filePath = path.join(
        config.modRequest.platformProjectRoot,
        'app',
        'src',
        'main',
        'java',
        ...(config.android?.package?.split('.') || ['com', 'anonymous']),
        'MainApplication.java',
      );

      try {
        if (fs.existsSync(filePath)) {
          let contents = fs.readFileSync(filePath, 'utf-8');

          if (
            !contents.includes(
              'import io.xogus.reactnative.sslpinning.SslPinningPackage;',
            )
          ) {
            contents = contents.replace(
              /import com\.facebook\.react\.shell\.MainReactPackage;/,
              `import com.facebook.react.shell.MainReactPackage;
import io.xogus.reactnative.sslpinning.SslPinningPackage;`,
            );
          }

          if (!contents.includes('new SslPinningPackage()')) {
            contents = contents.replace(
              /(new MainReactPackage\(\))/,
              `$1,
          new SslPinningPackage()`,
            );
          }

          fs.writeFileSync(filePath, contents);
        }
      } catch (error) {
        console.warn('Could not configure SSL Pinning for Android:', error);
      }

      return config;
    },
  ]);
};

module.exports = withReactNativeSSLPinning;
