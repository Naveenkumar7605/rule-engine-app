const { freeze } = require('../utils/object.util');

const HTTP_STATUS = freeze({
  OK: 200,
  CREATED: 201,

  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,

  INTERNAL_SERVER_ERROR: 500,
});

module.exports = HTTP_STATUS;
