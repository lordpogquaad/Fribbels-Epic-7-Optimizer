/**
 * What the three other webpack configs share: the renderer's packages stay external, and every build
 * keeps its compiled modules on disk.
 */

const path = require('node:path');
const webpack = require('webpack');
const { dependencies: externals } = require('../../2. Frontend/1. Source/package.json');

module.exports = {
  externals: Object.keys(externals || {}),

  // Compiled modules are kept under node_modules/.cache/webpack. Each config adds its own `name`
  // (⚠ without one, two configs of the same mode share a cache folder) and its own file below; webpack
  // follows that file's requires, so a change to this file or to the renderer's package.json counts too.
  cache: {
    type: 'filesystem',
    buildDependencies: { config: [__filename] },
  },

  output: {
    path: path.join(__dirname, '../..', '2. Frontend', '1. Source'),
    library: {
      type: 'commonjs2',
    },
  },

  resolve: {
    extensions: ['.js', '.json'],
    modules: [
      path.join(__dirname, '../..', '2. Frontend', '1. Source'),
      path.join(__dirname, '../..', '2. Frontend', '1. Source', 'node_modules'),
      'node_modules',
    ],
  },

  plugins: [
    new webpack.EnvironmentPlugin({
      NODE_ENV: 'production',
    }),
  ],

  optimization: {
    moduleIds: 'named',
  },
};
