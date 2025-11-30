function errorHandler(err, req, res, next) {
  console.error('Error:', {
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  let statusCode = 500;
  let message = 'Error interno del servidor';

  if (err.message.includes('no encontrado') || err.message.includes('No encontrado')) {
    statusCode = 404;
    message = err.message;
  } else if (err.message.includes('requerido') || err.message.includes('inválid')) {
    statusCode = 400;
    message = err.message;
  } else if (err.message.includes('Ya existe')) {
    statusCode = 409;
    message = err.message;
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
}

module.exports = errorHandler;