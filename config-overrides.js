const path = require('path');

module.exports = {
  webpack: function (config, env) {
    config.resolve.fallback = {
      "path": require.resolve("path-browserify"),
      "crypto": require.resolve("crypto-browserify"),
      "stream": require.resolve("stream-browserify"),
      "buffer": require.resolve("buffer/"),
      "querystring": require.resolve("querystring-es3"),
      "url": require.resolve("url/"),
      "fs": false, // To avoid using 'fs' in the browser
      "net": false, // To avoid using 'net' in the browser
      "http": false // To avoid using 'http' in the browser
    };

    return config;
  }
};
