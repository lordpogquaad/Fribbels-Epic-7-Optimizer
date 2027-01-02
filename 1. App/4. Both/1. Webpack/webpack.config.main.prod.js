/**
 * Production build of the Electron main process (main.prod.js), which `yarn start` runs. The packaged
 * app starts 5. Dev Only/main.dev.js itself ("main" in package.json).
 */

const path = require('node:path');
const webpack = require('webpack');
const { merge } = require('webpack-merge');
const TerserPlugin = require('terser-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const baseConfig = require('./webpack.config.base.js');
const CheckNodeEnv = require('../2. Build/1. Scripts/CheckNodeEnv.js');
const DeleteSourceMaps = require('../2. Build/1. Scripts/DeleteSourceMaps.js');

CheckNodeEnv('production');
DeleteSourceMaps();

module.exports = merge(baseConfig, {
  devtool: false,

  mode: 'production',

  cache: { name: 'main-prod', buildDependencies: { config: [__filename] } },

  stats: 'errors-warnings',

  target: 'electron-main',

  entry: './5. Dev Only/main.dev.js',

  output: {
    path: path.join(__dirname, '../..'),
    filename: './2. Frontend/1. Source/main.prod.js',
  },

  optimization: {
    minimizer: process.env.E2E_BUILD
      ? []
      : [
          new TerserPlugin({
            parallel: true,
          }),
        ],
  },

  plugins: [
    new BundleAnalyzerPlugin({
      analyzerMode: process.env.OPEN_ANALYZER === 'true' ? 'server' : 'disabled',
      openAnalyzer: process.env.OPEN_ANALYZER === 'true',
    }),

    // Written into the bundle at build time; each value is the default when the variable is unset.
    new webpack.EnvironmentPlugin({
      NODE_ENV: 'production',
      DEBUG_PROD: false,
      START_MINIMIZED: false,
      E2E_BUILD: false,
    }),
  ],

  // __dirname and __filename keep Node's own values instead of webpack's.
  node: {
    __dirname: false,
    __filename: false,
  },
});
