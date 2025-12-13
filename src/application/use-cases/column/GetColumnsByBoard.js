class GetColumnsByBoard {
  constructor(columnRepository, boardRepository) {
    this.columnRepository = columnRepository;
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

    const columns = await this.columnRepository.findByBoardId(boardId);

    return columns.map(column => ({
      id: column.id,
      boardId: column.boardId,
      name: column.name,
      position: column.position,
      createdAt: column.createdAt.toISOString(),
      updatedAt: column.updatedAt.toISOString()
    }));
  }
}

module.exports = GetColumnsByBoard;