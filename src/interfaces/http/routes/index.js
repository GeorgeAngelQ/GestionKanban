const express = require('express');
const createBoardRoutes = require('./boardRoutes');
const createUserRoutes = require('./userRoutes');

function createRoutes(controllers) {
  const router = express.Router();

  router.get('/health', (req, res) => {
    res.json({
      success: true,
      message: 'API Kanban funcionando correctamente',
      timestamp: new Date().toISOString()
    });
  });

  router.use('/boards', createBoardRoutes(controllers.boardController));
  router.use('/users', createUserRoutes(controllers.userController));
  return router;
}

module.exports = createRoutes;