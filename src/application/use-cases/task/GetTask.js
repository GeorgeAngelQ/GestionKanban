class GetTask {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  async execute(taskId) {
    if (!taskId) throw new Error('El ID de la tarea es requerido');

    const task = await this.taskRepository.findById(taskId);
    if (!task) throw new Error('Tarea no encontrada');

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

module.exports = GetTask;