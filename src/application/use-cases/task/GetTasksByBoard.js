class GetTasksByBoard {
  constructor(taskRepository, boardRepository) {
    this.taskRepository = taskRepository;
    this.boardRepository = boardRepository;
  }

  async execute(boardId) {
    if (!boardId) {
      throw new Error('El ID del tablero es requerido');
    }

    const boardExists = await this.boardRepository.exists(boardId);
    if (!boardExists) {
      throw new Error('El tablero no existe');
    }

    const tasks = await this.taskRepository.findByBoardId(boardId);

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

module.exports = GetTasksByBoard;
