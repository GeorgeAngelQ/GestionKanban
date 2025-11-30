const express = require('express');
const { validateBoardCreation, validateBoardUpdate } = require('../validators/boardValidator');

function createBoardRoutes(boardController) {
  const router = express.Router();

  router.post(
    '/',
    validateBoardCreation,
    (req, res, next) => boardController.create(req, res, next)
  );

  router.get(
    '/',
    (req, res, next) => boardController.list(req, res, next)
  );

  router.get(
    '/:id',
    (req, res, next) => boardController.getById(req, res, next)
  );

  router.put(
    '/:id',
    validateBoardUpdate,
    (req, res, next) => boardController.update(req, res, next)
  );

  router.delete(
    '/:id',
    (req, res, next) => boardController.delete(req, res, next)
  );

  return router;
}

module.exports = createBoardRoutes;
