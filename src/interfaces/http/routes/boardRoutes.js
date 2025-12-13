const express = require('express');
const { validateBoardCreation, validateBoardUpdate } = require('../validators/boardValidator');
const { authenticate } = require('../middlewares/auth');

function createBoardRoutes(boardController, authorizeBoardOwner) {
  const router = express.Router();

  router.get(
    '/my',
    authenticate,
    (req, res, next) => boardController.getMyBoards(req, res, next)
  );

  router.post(
    '/',
    authenticate,
    validateBoardCreation,
    (req, res, next) => boardController.create(req, res, next)
  );

  router.get(
    '/',
    authenticate,
    (req, res, next) => boardController.list(req, res, next)
  );

  router.get(
    '/:id/details',
    authenticate,
    (req, res, next) => boardController.getWithDetails(req, res, next)
  );

  router.get(
    '/:id',
    authenticate,
    (req, res, next) => boardController.getById(req, res, next)
  );

  router.put(
    '/:id',
    authenticate,
    authorizeBoardOwner,
    validateBoardUpdate,
    (req, res, next) => boardController.update(req, res, next)
  );

  router.delete(
    '/:id',
    authenticate,
    authorizeBoardOwner,
    (req, res, next) => boardController.delete(req, res, next)
  );

  return router;
}

module.exports = createBoardRoutes;
