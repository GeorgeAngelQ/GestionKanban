const ITaskRepository = require('../../../../domain/repositories/ITaskRepository');
const Task = require('../../../../domain/entities/Task');
const { Op } = require('sequelize');

class SequelizeTaskRepository extends ITaskRepository {
  constructor(taskModel, columnModel) {
    super();
    if (!taskModel) {
      throw new Error('taskModel es requerido');
    }
    this.taskModel = taskModel;
    this.columnModel = columnModel;
  }

  async save(task) {
    try {
      const taskData = {
        id: task.id,
        columnId: task.columnId,
        title: task.title,
        description: task.description,
        priority: task.priority,
        position: task.position,
        assignedTo: task.assignedTo,
        dueDate: task.dueDate,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt
      };

      const savedTask = await this.taskModel.create(taskData);
      return this._toDomain(savedTask);
    } catch (error) {
      throw new Error(`Error al guardar la tarea: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const taskData = await this.taskModel.findByPk(id);
      
      if (!taskData) {
        return null;
      }

      return this._toDomain(taskData);
    } catch (error) {
      throw new Error(`Error al buscar tarea: ${error.message}`);
    }
  }

  async findByColumnId(columnId) {
    try {
      const tasks = await this.taskModel.findAll({
        where: { columnId },
        order: [['position', 'ASC']]
      });

      return tasks.map(task => this._toDomain(task));
    } catch (error) {
      throw new Error(`Error al buscar tareas por columna: ${error.message}`);
    }
  }

  async findByBoardId(boardId) {
    try {
      const tasks = await this.taskModel.findAll({
        include: [{
          model: this.columnModel,
          as: 'column',
          where: { boardId },
          attributes: []
        }],
        order: [['position', 'ASC']],
      });

      return tasks.map(task => this._toDomain(task));
    } catch (error) {
      throw new Error(`Error al buscar tareas por tablero: ${error.message}`);
    }
  }

  async findByAssignedTo(userId) {
    try {
      const tasks = await this.taskModel.findAll({
        where: { assignedTo: userId },
        order: [['createdAt', 'DESC']]
      });

      return tasks.map(task => this._toDomain(task));
    } catch (error) {
      throw new Error(`Error al buscar tareas asignadas: ${error.message}`);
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

      const tasks = await this.taskModel.findAll({
        limit,
        offset,
        order: [[sortBy, order.toUpperCase()]]
      });

      return tasks.map(task => this._toDomain(task));
    } catch (error) {
      throw new Error(`Error al obtener tareas: ${error.message}`);
    }
  }

  async update(task) {
    try {
      const taskData = await this.taskModel.findByPk(task.id);

      if (!taskData) {
        throw new Error('Tarea no encontrada');
      }

      await taskData.update({
        columnId: task.columnId,
        title: task.title,
        description: task.description,
        priority: task.priority,
        position: task.position,
        assignedTo: task.assignedTo,
        dueDate: task.dueDate,
        updatedAt: task.updatedAt
      });

      return this._toDomain(taskData);
    } catch (error) {
      throw new Error(`Error al actualizar tarea: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const deletedCount = await this.taskModel.destroy({
        where: { id }
      });

      return deletedCount > 0;
    } catch (error) {
      throw new Error(`Error al eliminar tarea: ${error.message}`);
    }
  }

  async exists(id) {
    try {
      const count = await this.taskModel.count({
        where: { id }
      });

      return count > 0;
    } catch (error) {
      throw new Error(`Error al verificar existencia: ${error.message}`);
    }
  }

  async countByColumnId(columnId) {
    try {
      return await this.taskModel.count({
        where: { columnId }
      });
    } catch (error) {
      throw new Error(`Error al contar tareas: ${error.message}`);
    }
  }

  async countByBoardId(boardId) {
    try {
      const count = await this.taskModel.count({
        include: [{
          model: this.columnModel,
          as: 'column',
          where: { boardId },
          attributes: []
        }]
      });

      return count;
    } catch (error) {
      throw new Error(`Error al contar tareas del tablero: ${error.message}`);
    }
  }

  async getMaxPosition(columnId) {
    try {
      const result = await this.taskModel.max('position', {
        where: { columnId }
      });

      return result !== null ? result : -1;
    } catch (error) {
      throw new Error(`Error al obtener posición máxima: ${error.message}`);
    }
  }

  async findWithFilters(filters) {
    try {
      const where = {};
      const include = [];

      if (filters.columnId) {
        where.columnId = filters.columnId;
      }

      if (filters.assignedTo) {
        where.assignedTo = filters.assignedTo;
      }

      if (filters.priority) {
        where.priority = filters.priority;
      }

      if (filters.dueDateFrom || filters.dueDateTo) {
        where.dueDate = {};
        if (filters.dueDateFrom) {
          where.dueDate[Op.gte] = filters.dueDateFrom;
        }
        if (filters.dueDateTo) {
          where.dueDate[Op.lte] = filters.dueDateTo;
        }
      }

      if (filters.searchTerm) {
        where[Op.or] = [
          { title: { [Op.iLike]: `%${filters.searchTerm}%` } },
          { description: { [Op.iLike]: `%${filters.searchTerm}%` } }
        ];
      }

      if (filters.boardId) {
        include.push({
          model: this.columnModel,
          as: 'column',
          where: { boardId: filters.boardId },
          attributes: []
        });
      }

      const tasks = await this.taskModel.findAll({
        where,
        include,
        order: [['position', 'ASC']]
      });

      return tasks.map(task => this._toDomain(task));
    } catch (error) {
      throw new Error(`Error al buscar tareas con filtros: ${error.message}`);
    }
  }

  async findOverdue(boardId = null) {
    try {
      const where = {
        dueDate: {
          [Op.lt]: new Date()
        }
      };

      const options = {
        where,
        order: [['dueDate', 'ASC']]
      };

      if (boardId) {
        options.include = [{
          model: this.columnModel,
          as: 'column',
          where: { boardId },
          attributes: []
        }];
      }

      const tasks = await this.taskModel.findAll(options);

      return tasks.map(task => this._toDomain(task));
    } catch (error) {
      throw new Error(`Error al buscar tareas vencidas: ${error.message}`);
    }
  }

  async reorderTasks(columnId, positions) {
    try {
      const { sequelize } = this.taskModel;
      
      const result = await sequelize.transaction(async (transaction) => {
        const updatePromises = positions.map(({ id, position }) => {
          return this.taskModel.update(
            { position, updatedAt: new Date() },
            { where: { id, columnId }, transaction }
          );
        });

        await Promise.all(updatePromises);

        const updatedTasks = await this.taskModel.findAll({
          where: { columnId },
          order: [['position', 'ASC']],
          transaction
        });

        return updatedTasks.map(task => this._toDomain(task));
      });

      return result;
    } catch (error) {
      throw new Error(`Error al reordenar tareas: ${error.message}`);
    }
  }

  async deleteByColumnId(columnId) {
    try {
      const deletedCount = await this.taskModel.destroy({
        where: { columnId }
      });

      return deletedCount;
    } catch (error) {
      throw new Error(`Error al eliminar tareas de la columna: ${error.message}`);
    }
  }

  async deleteByBoardId(boardId) {
    try {
      const deletedCount = await this.taskModel.destroy({
        include: [{
          model: this.columnModel,
          as: 'column',
          where: { boardId }
        }]
      });

      return deletedCount;
    } catch (error) {
      throw new Error(`Error al eliminar tareas del tablero: ${error.message}`);
    }
  }

  async moveTasks(taskIds, targetColumnId) {
    try {
      const { sequelize } = this.taskModel;
      
      const result = await sequelize.transaction(async (transaction) => {

        const maxPos = await this.taskModel.max('position', {
          where: { columnId: targetColumnId },
          transaction
        });

        let nextPosition = (maxPos !== null ? maxPos : -1) + 1;

        const updatePromises = taskIds.map(async (taskId) => {
          await this.taskModel.update(
            { 
              columnId: targetColumnId, 
              position: nextPosition,
              updatedAt: new Date()
            },
            { where: { id: taskId }, transaction }
          );
          nextPosition++;
        });

        await Promise.all(updatePromises);

        const movedTasks = await this.taskModel.findAll({
          where: { id: taskIds },
          transaction
        });

        return movedTasks.map(task => this._toDomain(task));
      });

      return result;
    } catch (error) {
      throw new Error(`Error al mover tareas: ${error.message}`);
    }
  }

  _toDomain(taskData) {
    return new Task(
      taskData.id,
      taskData.columnId,
      taskData.title,
      taskData.description,
      taskData.priority,
      taskData.position,
      taskData.assignedTo,
      taskData.dueDate,
      taskData.createdAt,
      taskData.updatedAt
    );
  }
}

module.exports = SequelizeTaskRepository;