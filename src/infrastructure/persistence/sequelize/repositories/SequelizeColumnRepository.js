const IColumnRepository = require('../../../../domain/repositories/IColumnRepository');
const Column = require('../../../../domain/entities/Column');

class SequelizeColumnRepository extends IColumnRepository {
  constructor(columnModel) {
    super();
    if (!columnModel) {
      throw new Error('columnModel es requerido');
    }
    this.columnModel = columnModel;
  }

  async save(column) {
    try {
      const columnData = {
        id: column.id,
        boardId: column.boardId,
        name: column.name,
        position: column.position,
        createdAt: column.createdAt,
        updatedAt: column.updatedAt
      };

      const savedColumn = await this.columnModel.create(columnData);
      return this._toDomain(savedColumn);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        throw new Error('Ya existe una columna con ese nombre en el tablero');
      }
      throw new Error(`Error al guardar la columna: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const columnData = await this.columnModel.findByPk(id);
      
      if (!columnData) {
        return null;
      }

      return this._toDomain(columnData);
    } catch (error) {
      throw new Error(`Error al buscar columna: ${error.message}`);
    }
  }

  async findByBoardId(boardId) {
    try {
      const columns = await this.columnModel.findAll({
        where: { boardId },
        order: [['position', 'ASC']]
      });

      return columns.map(column => this._toDomain(column));
    } catch (error) {
      throw new Error(`Error al buscar columnas por tablero: ${error.message}`);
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

      const columns = await this.columnModel.findAll({
        limit,
        offset,
        order: [[sortBy, order.toUpperCase()]]
      });

      return columns.map(column => this._toDomain(column));
    } catch (error) {
      throw new Error(`Error al obtener columnas: ${error.message}`);
    }
  }

  async update(column) {
    try {
      const columnData = await this.columnModel.findByPk(column.id);

      if (!columnData) {
        throw new Error('Columna no encontrada');
      }

      await columnData.update({
        name: column.name,
        position: column.position,
        updatedAt: column.updatedAt
      });

      return this._toDomain(columnData);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        throw new Error('Ya existe una columna con ese nombre en el tablero');
      }
      throw new Error(`Error al actualizar columna: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const deletedCount = await this.columnModel.destroy({
        where: { id }
      });

      return deletedCount > 0;
    } catch (error) {
      throw new Error(`Error al eliminar columna: ${error.message}`);
    }
  }

  async exists(id) {
    try {
      const count = await this.columnModel.count({
        where: { id }
      });

      return count > 0;
    } catch (error) {
      throw new Error(`Error al verificar existencia: ${error.message}`);
    }
  }

  async countByBoardId(boardId) {
    try {
      return await this.columnModel.count({
        where: { boardId }
      });
    } catch (error) {
      throw new Error(`Error al contar columnas: ${error.message}`);
    }
  }

  async reorderColumns(boardId, positions) {
    try {
      const { sequelize } = this.columnModel;
      
      const result = await sequelize.transaction(async (transaction) => {
        const updatePromises = positions.map(({ id, position }) => {
          return this.columnModel.update(
            { position, updatedAt: new Date() },
            { where: { id, boardId }, transaction }
          );
        });

        await Promise.all(updatePromises);

        const updatedColumns = await this.columnModel.findAll({
          where: { boardId },
          order: [['position', 'ASC']],
          transaction
        });

        return updatedColumns.map(col => this._toDomain(col));
      });

      return result;
    } catch (error) {
      throw new Error(`Error al reordenar columnas: ${error.message}`);
    }
  }

  async getMaxPosition(boardId) {
    try {
      const result = await this.columnModel.max('position', {
        where: { boardId }
      });

      return result !== null ? result : -1;
    } catch (error) {
      throw new Error(`Error al obtener posición máxima: ${error.message}`);
    }
  }

  async findByBoardIdAndName(boardId, name) {
    try {
      const columnData = await this.columnModel.findOne({
        where: { boardId, name }
      });

      if (!columnData) {
        return null;
      }

      return this._toDomain(columnData);
    } catch (error) {
      throw new Error(`Error al buscar columna por nombre: ${error.message}`);
    }
  }

  async deleteByBoardId(boardId) {
    try {
      const deletedCount = await this.columnModel.destroy({
        where: { boardId }
      });

      return deletedCount;
    } catch (error) {
      throw new Error(`Error al eliminar columnas del tablero: ${error.message}`);
    }
  }

  _toDomain(columnData) {
    return new Column(
      columnData.id,
      columnData.boardId,
      columnData.name,
      columnData.position,
      columnData.createdAt,
      columnData.updatedAt
    );
  }
}

module.exports = SequelizeColumnRepository;