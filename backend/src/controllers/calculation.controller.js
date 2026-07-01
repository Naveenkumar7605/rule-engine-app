const { HTTP_STATUS } = require('../constants');
const calculationService = require('../services/calculation.service');

class CalculationController {
  calculate(req, res, next) {
    try {
      const result = calculationService.calculate(req.body);
      res.status(HTTP_STATUS.OK).json(result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new CalculationController();
