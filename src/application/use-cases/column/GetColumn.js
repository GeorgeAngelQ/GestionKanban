class GetColumn {
  constructor(columnRepository) {
    this.columnRepository = columnRepository;
  }

  async execute(columnId) {
    if (!columnId) {
      throw new Error('El ID de la columna es requerido');
    }

    const column = await this.columnRepository.findById(columnId);

    if (!column) {
      throw new Error('Columna no encontrada');
    }

    return {
      id: column.id,
      boardId: column.boardId,
      name: column.name,
      position: column.position,
      createdAt: column.createdAt.toISOString(),
      updatedAt: column.updatedAt.toISOString()
    };
  }
}

module.exports = GetColumn;