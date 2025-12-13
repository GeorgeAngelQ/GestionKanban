const Task = require('../../../domain/entities/Task');
const TaskPriority = require('../../../domain/value-objects/TaskPriority');
const { v4: uuidv4 } = require('uuid');

class CreateTask {
  constructor(taskRepository, columnRepository, userRepository) {
    this.taskRepository = taskRepository;
    this.columnRepository = columnRepository;
    this.userRepository = userRepository;
  }

  async execute(input) {
    this._validateInput(input);

    const column = await this.columnRepository.findById(input.columnId);
    if (!column) {
      throw new Error('La columna no existe');
    }

    let priority = 'MEDIUM';
    if (input.priority) {
      try {
        const priorityVO = new TaskPriority(input.priority);
        priority = priorityVO.value;
      } catch (error) {
        throw new Error(`Prioridad inválida: ${error.message}`);
      }
    }

    if (input.assignedTo) {
      const userExists = await this.userRepository.exists(input.assignedTo);
      if (!userExists) {
        throw new Error('El usuario asignado no existe');
      }
    }

    const maxPosition = await this.taskRepository.getMaxPosition(input.columnId);
    const newPosition = maxPosition + 1;

    const taskId = uuidv4();
    const task = Task.create(
      taskId,
      input.columnId,
      input.title,
      input.description || '',
      priority,
      newPosition
    );

    if (input.assignedTo) {
      task.assignTo(input.assignedTo);
    }

    if (input.dueDate) {
      task.setDueDate(input.dueDate);
    }

    if (!task.isValid()) {
      throw new Error('La tarea creada no es válida');
    }

    const savedTask = await this.taskRepository.save(task);
    return this._toOutputDTO(savedTask);
  }

  _validateInput(input) {
    if (!input) throw new Error('Los datos de entrada son requeridos');
    if (!input.columnId) throw new Error('El ID de la columna es requerido');
    if (!input.title) throw new Error('El título es requerido');
    if (typeof input.title !== 'string') throw new Error('El título debe ser texto');
    if (input.title.trim().length === 0) throw new Error('El título no puede estar vacío');
    if (input.title.length > 200) throw new Error('El título no puede exceder 200 caracteres');
    if (input.description && input.description.length > 2000) {
      throw new Error('La descripción no puede exceder 2000 caracteres');
    }
  }

  _toOutputDTO(task) {
    return {
      id: task.id,
      columnId: task.columnId,
      title: task.title,
      description: task.description,
      priority: task.priority,
      position: task.position,
      assignedTo: task.assignedTo,
      dueDate: task.dueDate ? task.dueDate.toISOString() : null,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString()
    };
  }
}

module.exports = CreateTask;