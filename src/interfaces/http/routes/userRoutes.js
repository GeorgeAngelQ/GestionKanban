const express = require('express');
const {
  validateUserRegistration,
  validateUserLogin,
  validateUserUpdate,
  validateEmailParam
} = require('../validators/userValidator');
const { authenticate } = require('../middlewares/auth');
const { authorizeOwner } = require('../middlewares/authorize');

function createUserRoutes(userController) {
  const router = express.Router();

  router.post(
    '/register',
    validateUserRegistration,
    (req, res, next) => userController.register(req, res, next)
  );

  router.post(
    '/login',
    validateUserLogin,
    (req, res, next) => userController.login(req, res, next)
  );

  router.post(
    '/refresh-token',
    (req, res, next) => userController.refreshToken(req, res, next)
  );

  router.get(
    '/me',
    authenticate,
    (req, res, next) => userController.getProfile(req, res, next)
  );

  router.put(
    '/me',
    authenticate,
    validateUserUpdate,
    (req, res, next) => userController.updateProfile(req, res, next)
  );

  router.get(
    '/',
    authenticate,
    (req, res, next) => userController.list(req, res, next)
  );

  router.get(
    '/:id',
    authenticate,
    (req, res, next) => userController.getById(req, res, next)
  );

  router.get(
    '/email/:email',
    authenticate,
    validateEmailParam,
    (req, res, next) => userController.getByEmail(req, res, next)
  );

  router.put(
    '/:id',
    authenticate,
    authorizeOwner,
    validateUserUpdate,
    (req, res, next) => userController.update(req, res, next)
  );

  router.delete(
    '/:id',
    authenticate,
    authorizeOwner,
    (req, res, next) => userController.delete(req, res, next)
  );

  return router;
}

module.exports = createUserRoutes;