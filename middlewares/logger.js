'use strict';
module.exports = (req, res, next) => {
  const start = Date.now();
  const url = req.originalUrl.split('?')[0];
  res.on('finish', () => {
    console.log(`${new Date().toISOString()} ${req.method} ${url} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
};
