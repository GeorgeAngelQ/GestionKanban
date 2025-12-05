const JwtService = require('../../../infrastructure/services/JwtService');

const jwtService = new JwtService();

function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    const token = jwtService.extractTokenFromHeader(authHeader);

    if (!token) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'Token de autenticación no proporcionado',
          code: 'NO_TOKEN'
        }
      });
    }

    let decoded;
    try {
      decoded = jwtService.verifyAccessToken(token);
    } catch (error) {
      if (error.message === 'Token expirado') {
        return res.status(401).json({
          success: false,
          error: {
            message: 'Token expirado',
            code: 'TOKEN_EXPIRED'
          }
        });
      }

      return res.status(401).json({
        success: false,
        error: {
          message: 'Token inválido',
          code: 'INVALID_TOKEN'
        }
      });
    }

    req.user = {
      id: decoded.userId,
      email: decoded.email
    };

    next();
  } catch (error) {
    console.error('Error en authenticate middleware:', error);
    return res.status(500).json({
      success: false,
      error: {
        message: 'Error al verificar autenticación'
      }
    });
  }
}

function optionalAuthenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    const token = jwtService.extractTokenFromHeader(authHeader);

    if (!token) {
      req.user = null;
      return next();
    }

    try {
      const decoded = jwtService.verifyAccessToken(token);
      req.user = {
        id: decoded.userId,
        email: decoded.email
      };
    } catch (error) {
      req.user = null;
    }

    next();
  } catch (error) {
    console.error('Error en optionalAuthenticate middleware:', error);
    req.user = null;
    next();
  }
}

module.exports = {
  authenticate,
  optionalAuthenticate
};