const jwt = require('jsonwebtoken');

class JwtService {
  constructor() {
    this.accessTokenSecret = process.env.JWT_ACCESS_SECRET;
    this.refreshTokenSecret = process.env.JWT_REFRESH_SECRET;
    this.accessTokenExpiry = process.env.JWT_ACCESS_EXPIRY;
    this.refreshTokenExpiry = process.env.JWT_REFRESH_EXPIRY ;
  }

  generateAccessToken(payload) {
    if (!payload.userId) {
      throw new Error('userId es requerido para generar el token');
    }

    return jwt.sign(
      {
        userId: payload.userId,
        email: payload.email,
        type: 'access'
      },
      this.accessTokenSecret,
      {
        expiresIn: this.accessTokenExpiry,
        issuer: 'kanban-api',
        audience: 'kanban-client'
      }
    );
  }

  generateRefreshToken(payload) {
    if (!payload.userId) {
      throw new Error('userId es requerido para generar el token');
    }

    return jwt.sign(
      {
        userId: payload.userId,
        type: 'refresh'
      },
      this.refreshTokenSecret,
      {
        expiresIn: this.refreshTokenExpiry,
        issuer: 'kanban-api',
        audience: 'kanban-client'
      }
    );
  }

  generateTokens(payload) {
    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload)
    };
  }

  verifyAccessToken(token) {
    try {
      const decoded = jwt.verify(token, this.accessTokenSecret, {
        issuer: 'kanban-api',
        audience: 'kanban-client'
      });

      if (decoded.type !== 'access') {
        throw new Error('Token inválido');
      }

      return decoded;
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('Token expirado');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new Error('Token inválido');
      }
      throw error;
    }
  }

  verifyRefreshToken(token) {
    try {
      const decoded = jwt.verify(token, this.refreshTokenSecret, {
        issuer: 'kanban-api',
        audience: 'kanban-client'
      });

      if (decoded.type !== 'refresh') {
        throw new Error('Token inválido');
      }

      return decoded;
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('Refresh token expirado');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new Error('Refresh token inválido');
      }
      throw error;
    }
  }

  decode(token) {
    return jwt.decode(token);
  }

  extractTokenFromHeader(authHeader) {
    if (!authHeader) {
      return null;
    }

    const parts = authHeader.split(' ');
    
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return null;
    }

    return parts[1];
  }
}

module.exports = JwtService;