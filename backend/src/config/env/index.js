require('dotenv').config();

const defaultConfig = require('./default.config');

function getConfigValue(defaults) {
  return function (key) {
    if (process.env[key] !== undefined) {
      return process.env[key];
    }

    if (defaults[key] !== undefined) {
      return defaults[key];
    }

    return undefined;
  };
}

const getValue = getConfigValue(defaultConfig);

module.exports = {
  PORT: Number(getValue('PORT')),
};
