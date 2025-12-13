class MoveTask {
  constructor(taskRepository, columnRepository) {
    this.taskRepository = taskRepository;
    this.columnRepository = columnRepository;
  }

  async execute(input) {
    if (!input.taskId) throw new Error('El ID de la tarea es requerido');
    if (!input.targetColumnId) throw new Error('El ID de la columna destino es requerido');
    if (input.targetPosition === undefined) throw new Error('La posición destino es requerida');

    const task = await this.taskRepository.findById(input.taskId);
    if (!task) throw new Error('Tarea no encontrada');

    const targetColumn = await this.columnRepository.findById(input.targetColumnId);
    if (!targetColumn) throw new Error('Columna destino no encontrada');

    task.moveToColumn(input.targetColumnId, input.targetPosition);

    const movedTask = await this.taskRepository.update(task);

    return {
      id: movedTask.id,
      columnId: movedTask.columnId,
      title: movedTask.title,
      description: movedTask.description,
      priority: movedTask.priority,
      position: movedTask.position,
      assignedTo: movedTask.assignedTo,
      dueDate: movedTask.dueDate ? movedTask.dueDate.toISOString() : null,
      createdAt: movedTask.createdAt.toISOString(),
      updatedAt: movedTask.updatedAt.toISOString()
    };
  }
}

module.exports = MoveTask;