class UpdateTask {
  constructor(taskRepository, userRepository) {
    this.taskRepository = taskRepository;
    this.userRepository = userRepository;
  }

  async execute(input) {
    if (!input.id) throw new Error('El ID de la tarea es requerido');

    const task = await this.taskRepository.findById(input.id);
    if (!task) throw new Error('Tarea no encontrada');

    if (input.title) {
      task.updateTitle(input.title);
    }

    if (input.description !== undefined) {
      task.updateDescription(input.description);
    }

    if (input.priority) {
      const priorityVO = new TaskPriority(input.priority);
      task.updatePriority(priorityVO.value);
    }

    if (input.assignedTo !== undefined) {
      if (input.assignedTo === null) {
        task.unassign();
      } else {
        const userExists = await this.userRepository.exists(input.assignedTo);
        if (!userExists) throw new Error('El usuario asignado no existe');
        task.assignTo(input.assignedTo);
      }
    }

    if (input.dueDate !== undefined) {
      task.setDueDate(input.dueDate);
    }

    const updatedTask = await this.taskRepository.update(task);

    return {
      id: updatedTask.id,
      columnId: updatedTask.columnId,
      title: updatedTask.title,
      description: updatedTask.description,
      priority: updatedTask.priority,
      position: updatedTask.position,
      assignedTo: updatedTask.assignedTo,
      dueDate: updatedTask.dueDate ? updatedTask.dueDate.toISOString() : null,
      createdAt: updatedTask.createdAt.toISOString(),
      updatedAt: updatedTask.updatedAt.toISOString()
    };
  }
}

module.exports = UpdateTask;