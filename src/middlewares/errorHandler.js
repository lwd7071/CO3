const errorHandler = (err, req, res, next) => {
  console.error('Error Stack:', err.stack || err);

  let statusCode = err.status || 500;
  let message = err.message || 'Internal Server Error';
  let errorCode = err.code || 'INTERNAL_SERVER_ERROR';

  if (err.code === 'ER_DUP_ENTRY') {
    statusCode = 409;
    errorCode = 'DUPLICATE_ENTRY';
    message = 'Du lieu da ton tai trong he thong.';
  }

  res.status(statusCode).json({
    success: false,
    error: errorCode,
    message: message
  });
};

module.exports = errorHandler;
