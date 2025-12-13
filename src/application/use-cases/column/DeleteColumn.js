class DeleteColumn {
  constructor(columnRepository, taskRepository) {
    this.columnRepository = columnRepository;
    this.taskRepository = taskRepository;
  }

  async execute(columnId) {
    if (!columnId) {
      throw new Error('El ID de la columna es requerido');
    }

    const exists = await this.columnRepository.exists(columnId);
    if (!exists) {
      throw new Error('Columna no encontrada');
    }

    await this.taskRepository.deleteByColumnId(columnId);

    const deleted = await this.columnRepository.delete(columnId);

    if (!deleted) {
      throw new Error('No se pudo eliminar la columna');
    }

    return { success: true };
  }
}

module.exports = DeleteColumn;