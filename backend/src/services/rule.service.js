const { MESSAGES, OPERATORS } = require("../constants");
const BadRequestException = require("../exceptions/bad-request.exception");
const ruleRepository = require("../repositories/rule.repository");

class RuleService {
  getAllRules() {
    return ruleRepository.getAllRules();
  }

  getRuleById(id) {
    const rule = ruleRepository.getRuleById(id);

    if (!rule) {
      throw new BadRequestException(MESSAGES.RULE.NOT_FOUND);
    }

    return rule;
  }

  createRule(payload) {
    this.validateRulePayload(payload);

    return ruleRepository.createRule({
      name: payload.name,
      logicalOperator: payload.logicalOperator || "AND",
      conditions: payload.conditions,
      result: payload.result,
    });
  }

  updateRule(id, payload) {
    const existing = ruleRepository.getRuleById(id);

    if (!existing) {
      throw new BadRequestException(MESSAGES.RULE.NOT_FOUND);
    }

    this.validateRulePayload(payload);

    return ruleRepository.updateRule(id, payload);
  }

  deleteRule(id) {
    const deleted = ruleRepository.deleteRule(id);

    if (!deleted) {
      throw new BadRequestException(MESSAGES.RULE.NOT_FOUND);
    }

    return {
      message: MESSAGES.RULE.DELETED,
    };
  }

  toggleRuleStatus(id) {
    const rule = ruleRepository.getRuleById(id);

    if (!rule) {
      throw new BadRequestException(MESSAGES.RULE.NOT_FOUND);
    }

    return ruleRepository.updateRule(id, {
      isActive: !rule.isActive,
    });
  }

  validateRulePayload(payload) {
    if (!payload.name) {
      throw new BadRequestException(MESSAGES.RULE.NAME_REQUIRED);
    }

    if (
      !payload.conditions ||
      !Array.isArray(payload.conditions) ||
      payload.conditions.length === 0
    ) {
      throw new BadRequestException(MESSAGES.RULE.CONDITIONS_REQUIRED);
    }

    if (payload.result === undefined || payload.result === null) {
      throw new BadRequestException(MESSAGES.RULE.RESULT_REQUIRED);
    }

    payload.conditions.forEach((condition) => {
      if (
        !condition.field ||
        !condition.operator ||
        condition.value === undefined
      ) {
        throw new BadRequestException(MESSAGES.RULE.INVALID_CONDITION);
      }
    });
  }

  getOperators() {
    return Object.entries(OPERATORS).map(([key, value]) => ({
      key,
      value,
    }));
  }
}

module.exports = new RuleService();
