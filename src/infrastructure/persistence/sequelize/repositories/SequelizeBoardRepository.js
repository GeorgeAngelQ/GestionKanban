  const IBoardRepository = require('../../../../domain/repositories/IBoardRepository');
  const Board = require('../../../../domain/entities/Board');

  class SequelizeBoardRepository extends IBoardRepository {

    constructor(boardModel) {
      super();
      if (!boardModel) {
        throw new Error('boardModel es requerido');
      }
      this.boardModel = boardModel;
    }

    async save(board) {
      try {
        const boardData = {
          id: board.id,
          name: board.name,
          description: board.description,
          userId: board.userId,
          createdAt: board.createdAt,
          updatedAt: board.updatedAt
        };

        const savedBoard = await this.boardModel.create(boardData);
        return this._toDomain(savedBoard);
      } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
          throw new Error('Ya existe un tablero con ese nombre');
        }
        throw new Error(`Error al guardar el tablero: ${error.message}`);
      }
    }

    async findById(id) {
      try {
        const boardData = await this.boardModel.findByPk(id);
        
        if (!boardData) {
          return null;
        }

        return this._toDomain(boardData);
      } catch (error) {
        throw new Error(`Error al buscar tablero: ${error.message}`);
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

        const boards = await this.boardModel.findAll({
          limit,
          offset,
          order: [[sortBy, order.toUpperCase()]]
        });

        return boards.map(board => this._toDomain(board));
      } catch (error) {
        throw new Error(`Error al obtener tableros: ${error.message}`);
      }
    }

    async update(board) {
      try {
        const boardData = await this.boardModel.findByPk(board.id);

        if (!boardData) {
          throw new Error('Tablero no encontrado');
        }

        await boardData.update({
          name: board.name,
          description: board.description,
          updatedAt: board.updatedAt
        });

        return this._toDomain(boardData);
      } catch (error) {
        throw new Error(`Error al actualizar tablero: ${error.message}`);
      }
    }

    async delete(id) {
      try {
        const deletedCount = await this.boardModel.destroy({
          where: { id }
        });

        return deletedCount > 0;
      } catch (error) {
        throw new Error(`Error al eliminar tablero: ${error.message}`);
      }
    }

    async exists(id) {
      try {
        const count = await this.boardModel.count({
          where: { id }
        });

        return count > 0;
      } catch (error) {
        throw new Error(`Error al verificar existencia: ${error.message}`);
      }
    }

    async findByName(searchTerm) {
      try {
        const { Op } = require('sequelize');
        
        const boards = await this.boardModel.findAll({
          where: {
            name: {
              [Op.iLike]: `%${searchTerm}%`
            }
          }
        });

        return boards.map(board => this._toDomain(board));
      } catch (error) {
        throw new Error(`Error al buscar por nombre: ${error.message}`);
      }
    }

    async count(filters = {}) {
      try {
        return await this.boardModel.count({
          where: filters
        });
      } catch (error) {
        throw new Error(`Error al contar tableros: ${error.message}`);
      }
    }

    async findByDateRange(startDate, endDate) {
      try {
        const { Op } = require('sequelize');
        
        const boards = await this.boardModel.findAll({
          where: {
            createdAt: {
              [Op.between]: [startDate, endDate]
            }
          },
          order: [['createdAt', 'DESC']]
        });

        return boards.map(board => this._toDomain(board));
      } catch (error) {
        throw new Error(`Error al buscar por rango de fechas: ${error.message}`);
      }
    }

    async existsByName(name, excludeId = null) {
      try {
        const { Op } = require('sequelize');
        
        const where = { name };
        
        if (excludeId) {
          where.id = { [Op.ne]: excludeId };
        }

        const count = await this.boardModel.count({ where });

        return count > 0;
      } catch (error) {
        throw new Error(`Error al verificar nombre duplicado: ${error.message}`);
      }
    }

    _toDomain(boardData) {
      return new Board(
        boardData.id,
        boardData.name,
        boardData.description,
        boardData.userId,
        boardData.createdAt,
        boardData.updatedAt
      );
    }

    _toDatabase(board) {
      return {
        id: board.id,
        name: board.name,
        description: board.description,
        createdAt: board.createdAt,
        updatedAt: board.updatedAt
      };
    }
  }

  module.exports = SequelizeBoardRepository;