'use strict';
const router = require('express').Router();
const c = require('../controllers/doctors');
const validate = require('../middlewares/validate');
const loadItem = require('../middlewares/loadItem');
const { doctor } = require('../schemas/doctor');

router.get('/doctors', c.list);
router.get('/doctors/new', c.newForm); // раньше, чем /:id
router.post('/doctors', validate(doctor), c.create);
router.get('/doctors/:id', loadItem, c.show);
router.get('/doctors/:id/edit', loadItem, c.editForm);
router.post('/doctors/:id', loadItem, validate(doctor), c.update);
router.post('/doctors/:id/delete', loadItem, c.remove);
router.get('/api/doctors', c.apiList);
router.get('/api/doctors/:id', loadItem, c.apiShow);

module.exports = router;
