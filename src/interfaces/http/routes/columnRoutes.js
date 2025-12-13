const express = require('express');
const { authenticate } = require('../middlewares/auth');
const {
  validateColumnCreation,
  validateColumnUpdate,
  validateColumnReorder
} = require('../validators/columnValidator');

function createColumnRoutes(columnController) {
  const router = express.Router();

  router.post(
    '/boards/:boardId/columns',
    authenticate,
    validateColumnCreation,
    (req, res, next) => columnController.create(req, res, next)
  );

  router.get(
    '/boards/:boardId/columns',
    authenticate,
    (req, res, next) => columnController.getByBoard(req, res, next)
  );

  router.patch(
    '/boards/:boardId/columns/reorder',
    authenticate,
    validateColumnReorder,
    (req, res, next) => columnController.reorder(req, res, next)
  );

  router.get(
    '/columns/:id',
    authenticate,
    (req, res, next) => columnController.getById(req, res, next)
  );

  router.put(
    '/columns/:id',
    authenticate,
    validateColumnUpdate,
    (req, res, next) => columnController.update(req, res, next)
  );

  router.delete(
    '/columns/:id',
    authenticate,
    (req, res, next) => columnController.delete(req, res, next)
  );

  return router;
}

module.exports = createColumnRoutes;