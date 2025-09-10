function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const details = err.details || undefined;

  if (process.env.NODE_ENV !== 'test') {
    console.error('Error:', status, message, details || '');
  }

  res.status(status).json({ error: { message, details } });
}

module.exports = { errorHandler };
