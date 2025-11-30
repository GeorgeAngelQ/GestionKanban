const express = require('express');
const createBoardRoutes = require('./boardRoutes');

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

  // router.use('/columns', createColumnRoutes(controllers.columnController));
  // router.use('/tasks', createTaskRoutes(controllers.taskController));

  return router;
}

module.exports = createRoutes;