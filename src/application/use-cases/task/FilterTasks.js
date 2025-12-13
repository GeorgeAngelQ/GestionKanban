class FilterTasks {
  constructor(taskRepository, boardRepository) {
    this.taskRepository = taskRepository;
    this.boardRepository = boardRepository;
  }

  async execute(filters) {
    if (!filters) {
      throw new Error('Los filtros son requeridos');
    }

    if (filters.boardId) {
      const boardExists = await this.boardRepository.exists(filters.boardId);
      if (!boardExists) {
        throw new Error('El tablero no existe');
      }
    }

    if (filters.priority) {
      const validPriorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
      if (!validPriorities.includes(filters.priority)) {
        throw new Error('Prioridad inválida');
      }
    }

    if (filters.dueDateFrom && !(filters.dueDateFrom instanceof Date)) {
      filters.dueDateFrom = new Date(filters.dueDateFrom);
    }

    if (filters.dueDateTo && !(filters.dueDateTo instanceof Date)) {
      filters.dueDateTo = new Date(filters.dueDateTo);
    }

    const tasks = await this.taskRepository.findWithFilters(filters);

    return tasks.map(task => ({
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
    }));
  }
}

module.exports = FilterTasks;