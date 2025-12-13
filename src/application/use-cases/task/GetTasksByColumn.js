class GetTasksByColumn {
  constructor(taskRepository, columnRepository) {
    this.taskRepository = taskRepository;
    this.columnRepository = columnRepository;
  }

  async execute(columnId) {
    if (!columnId) throw new Error('El ID de la columna es requerido');

    const columnExists = await this.columnRepository.exists(columnId);
    if (!columnExists) throw new Error('La columna no existe');

    const tasks = await this.taskRepository.findByColumnId(columnId);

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

module.exports = GetTasksByColumn;