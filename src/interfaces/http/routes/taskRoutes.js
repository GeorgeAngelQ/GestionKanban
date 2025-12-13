const express = require('express');
const { authenticate } = require('../middlewares/auth');
const {
  validateTaskCreation,
  validateTaskUpdate,
  validateTaskMove
} = require('../validators/taskValidator');

function createTaskRoutes(taskController) {
  const router = express.Router();

  router.get(
    '/users/me/tasks',
    authenticate,
    (req, res, next) => taskController.getMyTasks(req, res, next)
  );

  router.get(
    '/tasks/filter',
    authenticate,
    (req, res, next) => taskController.filter(req, res, next)
  );

  router.get(
    '/tasks/overdue',
    authenticate,
    (req, res, next) => taskController.getOverdue(req, res, next)
  );

  router.post(
    '/columns/:columnId/tasks',
    authenticate,
    validateTaskCreation,
    (req, res, next) => taskController.create(req, res, next)
  );

  router.get(
    '/columns/:columnId/tasks',
    authenticate,
    (req, res, next) => taskController.getByColumn(req, res, next)
  );

  router.get(
    '/boards/:boardId/tasks',
    authenticate,
    (req, res, next) => taskController.getByBoard(req, res, next)
  );
  
  router.get(
    '/tasks/:id',
    authenticate,
    (req, res, next) => taskController.getById(req, res, next)
  );

  router.put(
    '/tasks/:id',
    authenticate,
    validateTaskUpdate,
    (req, res, next) => taskController.update(req, res, next)
  );

  router.patch(
    '/tasks/:id/move',
    authenticate,
    validateTaskMove,
    (req, res, next) => taskController.move(req, res, next)
  );

  router.delete(
    '/tasks/:id',
    authenticate,
    (req, res, next) => taskController.delete(req, res, next)
  );

  return router;
}

module.exports = createTaskRoutes;