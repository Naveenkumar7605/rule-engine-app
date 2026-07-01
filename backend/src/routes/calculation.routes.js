const express = require('express');
const router = express.Router();
const calculationController = require('../controllers/calculation.controller');

router.post('/', calculationController.calculate);

module.exports = router;
