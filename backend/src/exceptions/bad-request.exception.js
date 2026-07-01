const AppException = require('./app.exception');
const HTTP_STATUS = require('../constants/http-status');

class BadRequestException extends AppException {
  constructor(message = 'Bad Request') {
    super(message, HTTP_STATUS.BAD_REQUEST);
  }
}

module.exports = BadRequestException;
