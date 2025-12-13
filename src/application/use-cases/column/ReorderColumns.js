class ReorderColumns {
  constructor(columnRepository, boardRepository) {
    this.columnRepository = columnRepository;
    this.boardRepository = boardRepository;
  }

  async execute(input) {
    if (!input.boardId) {
      throw new Error('El ID del tablero es requerido');
    }

    if (!input.positions || !Array.isArray(input.positions)) {
      throw new Error('Las posiciones deben ser un array');
    }

    if (input.positions.length === 0) {
      throw new Error('Debe proporcionar al menos una columna para reordenar');
    }

    // Verificar que el tablero existe
    const boardExists = await this.boardRepository.exists(input.boardId);
    if (!boardExists) {
      throw new Error('El tablero no existe');
    }

    // Validar formato de posiciones
    for (const item of input.positions) {
      if (!item.id || typeof item.position !== 'number') {
        throw new Error('Cada elemento debe tener id y position');
      }
      if (item.position < 0) {
        throw new Error('Las posiciones deben ser mayores o iguales a 0');
      }
    }

    // Reordenar
    const reorderedColumns = await this.columnRepository.reorderColumns(
      input.boardId,
      input.positions
    );

    return reorderedColumns.map(column => ({
      id: column.id,
      boardId: column.boardId,
      name: column.name,
      position: column.position,
      createdAt: column.createdAt.toISOString(),
      updatedAt: column.updatedAt.toISOString()
    }));
  }
}

module.exports = ReorderColumns;