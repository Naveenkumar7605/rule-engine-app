const { HTTP_STATUS } = require("../constants");
const ruleService = require("../services/rule.service");

class RuleController {
  getAllRules(req, res, next) {
    try {
      const rules = ruleService.getAllRules();
      res.status(HTTP_STATUS.OK).json(rules);
    } catch (err) {
      next(err);
    }
  }

  getRuleById(req, res, next) {
    try {
      const rule = ruleService.getRuleById(req.params.id);
      res.status(HTTP_STATUS.OK).json(rule);
    } catch (err) {
      next(err);
    }
  }

  addRule(req, res, next) {
    try {
      const rule = ruleService.createRule(req.body);
      res.status(HTTP_STATUS.OK).json(rule);
    } catch (err) {
      next(err);
    }
  }

  editRule(req, res, next) {
    try {
      const updated = ruleService.updateRule(req.params.id, req.body);
      res.status(HTTP_STATUS.OK).json(updated);
    } catch (err) {
      next(err);
    }
  }

  deleteRule(req, res, next) {
    try {
      const result = ruleService.deleteRule(req.params.id);
      res.status(HTTP_STATUS.OK).json(result);
    } catch (err) {
      next(err);
    }
  }

  toggleRule(req, res, next) {
    try {
      const updated = ruleService.toggleRuleStatus(req.params.id);
      res.status(HTTP_STATUS.OK).json(updated);
    } catch (err) {
      next(err);
    }
  }

  getOperators(req, res, next) {
    try {
      const operators = ruleService.getOperators();

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: operators,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RuleController();
