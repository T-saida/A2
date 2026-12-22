'use strict';
const service = require('../services/doctors');
module.exports = async (req, res, next) => {
  req.item = await service.find(req.params.id);
  if (!req.item) return next(Object.assign(new Error('Doctor not found'), { status: 404 }));
  next();
};
