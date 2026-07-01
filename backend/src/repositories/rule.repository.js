const cache = require('../utils/cache.util');

class RuleRepository {
  constructor() {
    this.cacheKey = 'rules';
  }

  getAllRules() {
    return cache.get(this.cacheKey);
  }

  getRuleById(id) {
    return cache
      .get(this.cacheKey)
      .find((rule) => rule.id === Number(id));
  }

  createRule(rule) {
    const rules = cache.get(this.cacheKey);

    const newRule = {
      id: Date.now(),
      isActive: true,
      ...rule,
    };

    rules.push(newRule);

    cache.set(this.cacheKey, rules);

    return newRule;
  }

  updateRule(id, payload) {
    const rules = cache.get(this.cacheKey);

    const index = rules.findIndex(
      (rule) => rule.id === Number(id)
    );

    if (index === -1) {
      return null;
    }

    rules[index] = {
      ...rules[index],
      ...payload,
    };

    cache.set(this.cacheKey, rules);

    return rules[index];
  }

  deleteRule(id) {
    const rules = cache.get(this.cacheKey);

    const index = rules.findIndex(
      (rule) => rule.id === Number(id)
    );

    if (index === -1) {
      return false;
    }

    rules.splice(index, 1);

    cache.set(this.cacheKey, rules);

    return true;
  }

  getActiveRules() {
  return cache
    .get(this.cacheKey)
    .filter((rule) => rule.isActive);
}
}

module.exports = new RuleRepository();