/**
 * The `yarn dev` build of the renderer: webpack-dev-server with hot module replacement, which writes
 * renderer.dev.js to disk and starts Electron after the first build without errors.
 */

const path = require('node:path');
const webpack = require('webpack');
const { merge } = require('webpack-merge');
const { spawn } = require('node:child_process');
const baseConfig = require('./webpack.config.base.js');
const CheckNodeEnv = require('../2. Build/1. Scripts/CheckNodeEnv.js');

// A tool that only loads this file may leave NODE_ENV unset, so only `production` is refused.
if (process.env.NODE_ENV === 'production') {
  CheckNodeEnv('development');
}

const port = process.env.PORT || 1212;
const publicPath = `http://localhost:${port}/dist`;

module.exports = merge(baseConfig, {
  devtool: 'inline-source-map',

  mode: 'development',

  cache: { name: 'renderer-dev', buildDependencies: { config: [__filename] } },

  target: 'electron-renderer',

  entry: [
    'core-js',
    'regenerator-runtime/runtime',
    require.resolve('../../2. Frontend/1. Source/4. JS/6. Shared/1. Core/init.js'),
  ],

  output: {
    publicPath: `http://localhost:${port}/dist/`,
    filename: 'renderer.dev.js',
    path: path.join(__dirname, '../..', '2. Frontend', '1. Source'),
  },

  module: {
    rules: [
      // app.global.css, the one stylesheet init.js imports. The page links every other stylesheet, font and
      // image itself, so no other file type needs a rule.
      {
        test: /\.global\.css$/,
        use: [
          {
            loader: 'style-loader',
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
  plugins: [
    // Written into the bundle at build time; the value is the default when the variable is unset.
    new webpack.EnvironmentPlugin({
      NODE_ENV: 'development',
    }),
  ],

  node: {
    __dirname: false,
    __filename: false,
  },

  optimization: {
    emitOnErrors: false,
  },

  // ⚠ The compiler's watch options belong here, not under devServer.watchFiles: webpack-dev-server 6 stops
  // there with "Non-string provided as watch path".
  watchOptions: {
    aggregateTimeout: 300,
    ignored: /node_modules/,
    // No poll: native watching on local NTFS. If saves are missed, restore `poll: 1000`.
  },

  devServer: {
    port,
    hot: true,
    compress: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
    client: {
      webSocketURL: `ws://localhost:${port}/ws`,
    },
    historyApiFallback: {
      verbose: true,
      disableDotRule: false,
    },
    devMiddleware: {
      publicPath,
      writeToDisk: (filePath) => filePath.endsWith('renderer.dev.js'),
    },
    setupMiddlewares(middlewares, devServer) {
      if (process.env.START_HOT) {
        if (!process.env.E7_BUILD_QUIET) console.log('Starting Main Process...');
        let mainProcess = null;
        devServer.compiler.hooks.done.tap('StartMainProcess', (stats) => {
          if (!mainProcess && !stats.hasErrors()) {
            // Delete ELECTRON_RUN_AS_NODE so Electron doesn't run in
            // pure Node mode (set by Claude Code CLI and similar Electron hosts).
            const spawnEnv = { ...process.env };
            delete spawnEnv.ELECTRON_RUN_AS_NODE;
            mainProcess = spawn('npm run start-main-dev', {
              shell: true,
              env: spawnEnv,
              stdio: 'inherit',
            })
              .on('close', (code) => process.exit(code))
              .on('error', (spawnError) => console.error(spawnError));
          }
        });
      }
      return middlewares;
    },
  },
});
