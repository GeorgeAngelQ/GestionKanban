const express = require('express');
const createRoutes = require('./interfaces/http/routes');
const errorHandler = require('./interfaces/http/middlewares/errorHandler');
const notFound = require('./interfaces/http/middlewares/notFound');
const requestLogger = require('./interfaces/http/middlewares/requestLogger');
const corsMiddleware = require('./interfaces/http/middlewares/cors');

function createApp(controllers) {
  const app = express();

  app.use(corsMiddleware);

  app.use(express.json());

  app.use(express.urlencoded({ extended: true }));

  if (process.env.NODE_ENV === 'development') {
    app.use(requestLogger);
  }

  app.use('/api', createRoutes(controllers));

  // Ruta raíz
  app.get('/', (req, res) => {
    res.json({
      success: true,
      message: 'API Kanban',
      version: '1.0.0',
      endpoints: {
        health: '/api/health',
        boards: '/api/boards'
      }
    });
  });

  app.use(notFound);

  app.use(errorHandler);

  return app;
}

module.exports = createApp;