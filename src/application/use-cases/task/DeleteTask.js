const CreateColumn = require("../column/CreateColumn");

class DeleteTask {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  async execute(taskId) {
    if (!taskId) throw new Error('El ID de la tarea es requerido');

    const exists = await this.taskRepository.exists(taskId);
    if (!exists) throw new Error('Tarea no encontrada');

    const deleted = await this.taskRepository.delete(taskId);
    if (!deleted) throw new Error('No se pudo eliminar la tarea');

    return { success: true };
  }
}

module.exports = DeleteTask;