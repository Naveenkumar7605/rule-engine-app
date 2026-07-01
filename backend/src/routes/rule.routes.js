const express = require('express');
const router = express.Router();
const ruleController = require('../controllers/rule.controller');

router.get('/operators', ruleController.getOperators);

router.get('/', ruleController.getAllRules);
router.get('/:id', ruleController.getRuleById);
router.post('/', ruleController.addRule); // Add rule
router.put('/:id', ruleController.editRule); // Edit rule
router.delete('/:id', ruleController.deleteRule);
router.patch('/:id/toggle', ruleController.toggleRule);

module.exports = router;
