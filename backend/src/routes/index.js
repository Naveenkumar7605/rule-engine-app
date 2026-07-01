const express = require('express');
const router = express.Router();

const ruleRoutes = require('./rule.routes');
const calculationRoutes = require('./calculation.routes');

router.use('/rules', ruleRoutes);
router.use('/calculate', calculationRoutes);

module.exports = router;
