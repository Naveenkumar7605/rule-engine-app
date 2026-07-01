const { MESSAGES } = require("../constants");
const BadRequestException = require("../exceptions/bad-request.exception");
const ruleRepository = require("../repositories/rule.repository");
const { findMatchingRule } = require("../utils/ruleEvaluator.util");

class CalculationService {
  calculate(customerData) {
    const activeRules = ruleRepository.getActiveRules();
    const matchedRule = findMatchingRule(activeRules, customerData);
    if (!matchedRule) {
      throw new BadRequestException(MESSAGES.RULE.NOT_FOUND);
    }

    return {
      matchedRule: matchedRule.name,
      result: matchedRule.result,
    };
  }
}

module.exports = new CalculationService();
