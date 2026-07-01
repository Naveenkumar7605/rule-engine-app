function getFieldValue(obj, fieldPath) {
  return fieldPath
    .split(".")
    .reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function checkCondition(condition, data) {
  const actual = getFieldValue(data, condition.field);
  const expected = condition.value;

  switch (condition.operator) {
    case "==":
      return String(actual) === String(expected);
    case "!=":
      return String(actual) !== String(expected);
    case ">=":
      return Number(actual) >= Number(expected);
    case "<=":
      return Number(actual) <= Number(expected);
    case ">":
      return Number(actual) > Number(expected);
    case "<":
      return Number(actual) < Number(expected);
    default:
      return false;
  }
}

function isRuleMatched(rule, data) {
  const results = rule.conditions.map((c) => checkCondition(c, data));
  return rule.logicalOperator === "OR"
    ? results.some(Boolean)
    : results.every(Boolean); // default AND
}

function findMatchingRule(rules, data) {
  return (
    rules.find((rule) => rule.isActive && isRuleMatched(rule, data)) || null
  );
}

module.exports = { isRuleMatched, findMatchingRule };
