const express = require('express');
const createBoardRoutes = require('./boardRoutes');
const createUserRoutes = require('./userRoutes');
const createColumnRoutes = require('./columnRoutes');
const createTaskRoutes = require('./taskRoutes');

function createRoutes(controllers, middlewares) {
  const router = express.Router();

  router.get('/health', (req, res) => {
    res.json({
      success: true,
      message: 'API Kanban funcionando correctamente',
      timestamp: new Date().toISOString()
    });
  });

  router.use('/boards', createBoardRoutes(
    controllers.boardController,
    middlewares.authorizeBoardOwner
  ));
  
  router.use('/users', createUserRoutes(controllers.userController));

  const columnRoutes = createColumnRoutes(controllers.columnController);
  const taskRoutes = createTaskRoutes(controllers.taskController);

  router.use('/', columnRoutes);
  router.use('/', taskRoutes);

  return router;
}

module.exports = createRoutes;