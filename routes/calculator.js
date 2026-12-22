'use strict';
const router = require('express').Router();
const c = require('../controllers/calculator');

router.get('/', c.form);
router.post('/calculate', c.submit);
router.get('/about', c.about);
router.get('/api/calculate', c.apiCalculate);
router.route('/api/history').get(c.history).delete(c.clear);

module.exports = router;
