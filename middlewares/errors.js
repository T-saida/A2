'use strict';
function send(req, res, status, message) {
  if (req.originalUrl.startsWith('/api/')) return res.status(status).json({ error: message });
  res.status(status).render('error', { title: String(status), message });
}

const notFound = (req, res) => send(req, res, 404, 'Not Found');

// Express узнаёт обработчик ошибок по четырём параметрам
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  send(req, res, status, status >= 500 ? 'Something went wrong' : err.message);
}

module.exports = { notFound, errorHandler };
