const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const fs = require('fs');
const path = require('path');
const exclusionList = require('metro-config/src/defaults/exclusionList');

// ✅ Windows-specific paths
const rnwPath = fs.realpathSync(
    path.resolve(require.resolve('react-native-windows/package.json'), '..')
);

// ✅ Get default config for all platforms
const defaultConfig = getDefaultConfig(__dirname);
const { assetExts, sourceExts } = defaultConfig.resolver;

const config = {
  transformer: {
    // ✅ Use react-native-svg-transformer for all platforms
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    // ✅ Exclude SVGs from default assets
    assetExts: assetExts.filter((ext) => ext !== 'svg'),

    // ✅ Add SVG support for all platforms
    sourceExts: [...sourceExts, 'svg'],

    // ✅ Windows-specific blockList to avoid build issues
    blockList: exclusionList([
      // Prevents Metro server from crashing if already running on Windows
      new RegExp(
          `${path.resolve(__dirname, 'windows').replace(/[/\\]/g, '/')}.*`
      ),
      // Avoids EBUSY errors on msbuild.ProjectImports.zip
      new RegExp(`${rnwPath}/build/.*`),
      new RegExp(`${rnwPath}/target/.*`),
      /.*\.ProjectImports\.zip/,
    ]),
  },
};

module.exports = mergeConfig(defaultConfig, config);
