// metro.config.js
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const projectRoot = __dirname;

// Obfuscation configuration for banking app security
const jsoMetroPlugin = require('obfuscator-io-metro-plugin')(
  {
    // Obfuscation options optimized for banking app
    compact: true,
    sourceMap: false,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.75,
    deadCodeInjection: true,
    deadCodeInjectionThreshold: 0.4,
    debugProtection: true,
    disableConsoleOutput: true,

    // Identifier obfuscation
    identifierNamesGenerator: 'hexadecimal',
    renameGlobals: false,

    // Self defending
    selfDefending: true,

    // String obfuscation - Conservative settings for React Native
    stringArray: true,
    stringArrayShuffle: true,
    stringArrayThreshold: 0.75,
    splitStrings: true,
    splitStringsChunkLength: 3,

    // Numbers to expressions
    numbersToExpressions: true,

    // Simplify code
    simplify: true,

    // Target environment
    target: 'node',

    // Reserved names to prevent breaking React Native
    reservedNames: [
      // React Native core
      '^React',
      '^__',
      'require',
      'module',
      'exports',
      'global',
      'navigator',
      'console',
      '__d',
      '__r',
      '__DEV__',
      'HermesInternal',
      '__fbBatchedBridge',

      // React specific
      'Component',
      'PureComponent',
      'useState',
      'useEffect',
      'useCallback',
      'useMemo',
      'useContext',

      // React Native specific
      'AppRegistry',
      'NativeModules',
      'Platform',
      'Dimensions',
      'Alert',
      'AsyncStorage',

      // Navigation
      'navigation',
      'route',

      // Expo specific
      'Expo',
      'Constants',
      'Asset',
      'registerRootComponent',
    ],
  },
  {
    runInDev: false,
    logObfuscatedFiles: true,
  },
);

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Add asset handling configuration
config.resolver.assetExts.push('png', 'jpg', 'jpeg', 'gif', 'webp');
config.resolver.extraNodeModules = {
  '@': path.resolve(projectRoot),
};

// Bundle size optimizations
config.transformer = {
  ...config.transformer,
  minifierConfig: {
    // Enable advanced minification
    mangle: {
      keep_fnames: true,
    },
    output: {
      ascii_only: true,
      comments: false,
      webkit: true,
    },
    sourceMap: false,
    toplevel: false,
    warnings: false,
    parse: {},
    compress: {
      drop_console: true, // Remove console.log in production
      drop_debugger: true,
      pure_getters: true,
      unsafe: true,
      unsafe_comps: true,
      warnings: false,
    },
  },
};

// Exclude development dependencies from bundle
config.resolver.blacklistRE =
  /(.*\/__tests__\/.*|.*\/test\/.*|.*\.test\..*|.*\.spec\..*)/;

module.exports = {
  ...config,
  ...jsoMetroPlugin,
};
