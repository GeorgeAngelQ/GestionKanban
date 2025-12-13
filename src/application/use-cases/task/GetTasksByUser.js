class GetTasksByUser {
  constructor(taskRepository, userRepository) {
    this.taskRepository = taskRepository;
    this.userRepository = userRepository;
  }

  async execute(userId) {
    if (!userId) {
      throw new Error('El ID del usuario es requerido');
    }

    const userExists = await this.userRepository.exists(userId);
    if (!userExists) {
      throw new Error('El usuario no existe');
    }

    const tasks = await this.taskRepository.findByAssignedTo(userId);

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

module.exports = GetTasksByUser;