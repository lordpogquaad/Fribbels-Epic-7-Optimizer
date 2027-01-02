/**
 * Production build of the renderer, into 8. DIST.
 */

const path = require('node:path');
const webpack = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const { merge } = require('webpack-merge');
const TerserPlugin = require('terser-webpack-plugin');
const baseConfig = require('./webpack.config.base.js');
const CheckNodeEnv = require('../2. Build/1. Scripts/CheckNodeEnv.js');
const DeleteSourceMaps = require('../2. Build/1. Scripts/DeleteSourceMaps.js');

CheckNodeEnv('production');
DeleteSourceMaps();

module.exports = merge(baseConfig, {
  devtool: process.env.DEBUG_PROD === 'true' ? 'source-map' : false,

  mode: 'production',

  cache: {
    name: 'renderer-prod',
    // These variables change `devtool` and `target` below, so each combination needs its own cache.
    version: ['DEBUG_PROD', 'E2E_BUILD', 'ERB_SECURE']
      .map((key) => process.env[key] ?? '')
      .join('|'),
    buildDependencies: { config: [__filename] },
  },

  stats: 'errors-warnings',

  target:
    process.env.E2E_BUILD || process.env.ERB_SECURE !== 'true'
      ? 'electron-renderer'
      : 'electron-preload',

  entry: [
    'core-js',
    'regenerator-runtime/runtime',
    path.join(__dirname, '../..', '2. Frontend/1. Source/4. JS/6. Shared/1. Core/init.js'),
  ],

  output: {
    path: path.join(__dirname, '../..', '2. Frontend/1. Source/8. DIST'),
    publicPath: './dist/',
    filename: 'renderer.prod.js',
    clean: true,
  },

  module: {
    rules: [
      // app.global.css, the one stylesheet init.js imports, goes to style.css. The page links every other
      // stylesheet, font and image itself, so no other file type needs a rule.
      {
        test: /\.global\.css$/,
        use: [
          {
            loader: MiniCssExtractPlugin.loader,
            options: {
              publicPath: './',
            },
          },
          {
            loader: 'css-loader',
            options: {
              sourceMap: true,
            },
          },
        ],
      },
    ],
  },

  optimization: {
    minimizer: process.env.E2E_BUILD
      ? []
      : [
          new TerserPlugin({
            parallel: true,
          }),
          new CssMinimizerPlugin(),
        ],
  },

  plugins: [
    // Written into the bundle at build time; each value is the default when the variable is unset.
    new webpack.EnvironmentPlugin({
      NODE_ENV: 'production',
      DEBUG_PROD: false,
      E2E_BUILD: false,
    }),

    new MiniCssExtractPlugin({
      filename: 'style.css',
    }),

    new BundleAnalyzerPlugin({
      analyzerMode: process.env.OPEN_ANALYZER === 'true' ? 'server' : 'disabled',
      openAnalyzer: process.env.OPEN_ANALYZER === 'true',
    }),
  ],
});
