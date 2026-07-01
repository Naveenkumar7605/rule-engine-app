const { freeze } = require('../utils/object.util');

module.exports = freeze({
  RULE: {
    NOT_FOUND: 'Rule not found',
    CREATED: 'Rule created successfully',
    UPDATED: 'Rule updated successfully',
    DELETED: 'Rule deleted successfully',
    NO_MATCH: 'No matching rule found for this customer',

    NAME_REQUIRED: 'Rule name is required',
    CONDITIONS_REQUIRED: 'At least one condition is required',
    RESULT_REQUIRED: 'Result value is required',
    INVALID_CONDITION: 'Each condition must have field, operator and value',
  },

  COMMON: {
    INTERNAL_SERVER_ERROR: 'Internal server error',
    BAD_REQUEST: 'Bad request',
  },
});
