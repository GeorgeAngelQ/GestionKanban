const IUserRepository = require('../../../../domain/repositories/IUserRepository');
const User = require('../../../../domain/entities/User');

class SequelizeUserRepository extends IUserRepository {
  constructor(userModel) {
    super();
    if (!userModel) {
      throw new Error('userModel es requerido');
    }
    this.userModel = userModel;
  }

  async save(user) {
    try {
      const userData = {
        id: user.id,
        email: user.email,
        password: user.password,
        name: user.name,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      };

      const savedUser = await this.userModel
        .scope('withPassword')
        .create(userData);
      
      return this._toDomain(savedUser);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        throw new Error('El email ya está registrado');
      }
      throw new Error(`Error al guardar el usuario: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const userData = await this.userModel
        .scope('withPassword')
        .findByPk(id);
      
      if (!userData) {
        return null;
      }

      return this._toDomain(userData);
    } catch (error) {
      throw new Error(`Error al buscar usuario: ${error.message}`);
    }
  }

  async findByEmail(email) {
    try {
      const userData = await this.userModel
        .scope('withPassword')
        .findOne({
          where: { email: email.toLowerCase() }
        });
      
      if (!userData) {
        return null;
      }

      return this._toDomain(userData);
    } catch (error) {
      throw new Error(`Error al buscar usuario por email: ${error.message}`);
    }
  }

  async findAll(options = {}) {
    try {
      const {
        limit = 100,
        offset = 0,
        sortBy = 'createdAt',
        order = 'DESC'
      } = options;

      const users = await this.userModel
        .scope('withPassword')
        .findAll({
          limit,
          offset,
          order: [[sortBy, order.toUpperCase()]]
        });

      return users.map(user => this._toDomain(user));
    } catch (error) {
      throw new Error(`Error al obtener usuarios: ${error.message}`);
    }
  }

  async update(user) {
    try {
      const userData = await this.userModel
        .scope('withPassword')
        .findByPk(user.id);

      if (!userData) {
        throw new Error('Usuario no encontrado');
      }

      await userData.update({
        email: user.email,
        password: user.password,
        name: user.name,
        updatedAt: user.updatedAt
      });

      return this._toDomain(userData);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        throw new Error('El email ya está registrado');
      }
      throw new Error(`Error al actualizar usuario: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const deletedCount = await this.userModel.destroy({
        where: { id }
      });

      return deletedCount > 0;
    } catch (error) {
      throw new Error(`Error al eliminar usuario: ${error.message}`);
    }
  }

  async exists(id) {
    try {
      const count = await this.userModel.count({
        where: { id }
      });

      return count > 0;
    } catch (error) {
      throw new Error(`Error al verificar existencia: ${error.message}`);
    }
  }

  async existsByEmail(email, excludeId = null) {
    try {
      const { Op } = require('sequelize');
      
      const where = { email: email.toLowerCase() };
      
      if (excludeId) {
        where.id = { [Op.ne]: excludeId };
      }

      const count = await this.userModel.count({ where });

      return count > 0;
    } catch (error) {
      throw new Error(`Error al verificar email duplicado: ${error.message}`);
    }
  }

  async findByName(searchTerm) {
    try {
      const { Op } = require('sequelize');
      
      const users = await this.userModel
        .scope('withPassword')
        .findAll({
          where: {
            name: {
              [Op.iLike]: `%${searchTerm}%`
            }
          }
        });

      return users.map(user => this._toDomain(user));
    } catch (error) {
      throw new Error(`Error al buscar por nombre: ${error.message}`);
    }
  }

  async count(filters = {}) {
    try {
      return await this.userModel.count({
        where: filters
      });
    } catch (error) {
      throw new Error(`Error al contar usuarios: ${error.message}`);
    }
  }

  async findByDateRange(startDate, endDate) {
    try {
      const { Op } = require('sequelize');
      
      const users = await this.userModel
        .scope('withPassword')
        .findAll({
          where: {
            createdAt: {
              [Op.between]: [startDate, endDate]
            }
          },
          order: [['createdAt', 'DESC']]
        });

      return users.map(user => this._toDomain(user));
    } catch (error) {
      throw new Error(`Error al buscar por rango de fechas: ${error.message}`);
    }
  }

  _toDomain(userData) {
    return new User(
      userData.id,
      userData.email,
      userData.password,
      userData.name,
      userData.createdAt,
      userData.updatedAt
    );
  }
}

module.exports = SequelizeUserRepository;