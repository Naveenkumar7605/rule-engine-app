const { freeze } = require("../utils/object.util");

const OPERATORS = freeze({
  EQ: '==',
  NE: '!=',
  GT: '>',
  GTE: '>=',
  LT: '<',
  LTE: '<=',
});

module.exports = OPERATORS;