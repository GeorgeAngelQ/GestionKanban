class UpdateColumn {
  constructor(columnRepository) {
    this.columnRepository = columnRepository;
  }

  async execute(input) {
    if (!input.id) {
      throw new Error('El ID de la columna es requerido');
    }

    const column = await this.columnRepository.findById(input.id);
    if (!column) {
      throw new Error('Columna no encontrada');
    }

    if (input.name) {
      if (typeof input.name !== 'string' || input.name.trim().length === 0) {
        throw new Error('El nombre no puede estar vacío');
      }

      const existingColumn = await this.columnRepository.findByBoardIdAndName(
        column.boardId,
        input.name
      );
      if (existingColumn && existingColumn.id !== column.id) {
        throw new Error(`Ya existe una columna con el nombre "${input.name}" en este tablero`);
      }

      column.updateName(input.name);
    }

    const updatedColumn = await this.columnRepository.update(column);

    return {
      id: updatedColumn.id,
      boardId: updatedColumn.boardId,
      name: updatedColumn.name,
      position: updatedColumn.position,
      createdAt: updatedColumn.createdAt.toISOString(),
      updatedAt: updatedColumn.updatedAt.toISOString()
    };
  }
}

module.exports = UpdateColumn;