function authorizeOwner(req, res, next) {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'No autenticado',
          code: 'NOT_AUTHENTICATED'
        }
      });
    }

    const resourceId = req.params.id;

    if (!resourceId) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'ID del recurso no proporcionado'
        }
      });
    }

    if (req.user.id !== resourceId) {
      return res.status(403).json({
        success: false,
        error: {
          message: 'No tienes permiso para acceder a este recurso',
          code: 'FORBIDDEN'
        }
      });
    }

    next();
  } catch (error) {
    console.error('Error en authorizeOwner middleware:', error);
    return res.status(500).json({
      success: false,
      error: {
        message: 'Error al verificar autorización'
      }
    });
  }
}

function authorizeOwnerBy(paramName = 'id') {
  return (req, res, next) => {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({
          success: false,
          error: {
            message: 'No autenticado',
            code: 'NOT_AUTHENTICATED'
          }
        });
      }

      const resourceId = req.params[paramName];

      if (!resourceId) {
        return res.status(400).json({
          success: false,
          error: {
            message: `Parámetro ${paramName} no proporcionado`
          }
        });
      }

      if (req.user.id !== resourceId) {
        return res.status(403).json({
          success: false,
          error: {
            message: 'No tienes permiso para acceder a este recurso',
            code: 'FORBIDDEN'
          }
        });
      }

      next();
    } catch (error) {
      console.error('Error en authorizeOwnerBy middleware:', error);
      return res.status(500).json({
        success: false,
        error: {
          message: 'Error al verificar autorización'
        }
      });
    }
  };
}

function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({
          success: false,
          error: {
            message: 'No autenticado',
            code: 'NOT_AUTHENTICATED'
          }
        });
      }

      const userRole = req.user.role || 'user';

      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          error: {
            message: 'No tienes los permisos necesarios',
            code: 'INSUFFICIENT_PERMISSIONS'
          }
        });
      }

      next();
    } catch (error) {
      console.error('Error en authorizeRoles middleware:', error);
      return res.status(500).json({
        success: false,
        error: {
          message: 'Error al verificar permisos'
        }
      });
    }
  };
}

module.exports = {
  authorizeOwner,
  authorizeOwnerBy,
  authorizeRoles
};