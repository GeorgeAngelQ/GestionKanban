class GetBoard {
  constructor(boardRepository) {
    this.boardRepository = boardRepository;
  }

  async execute(id) {
    if (!id) {
      throw new Error('El ID del tablero es requerido');
    }

    const board = await this.boardRepository.findById(id);

    if (!board) {
      throw new Error('Tablero no encontrado');
    }

    return {
      id: board.id,
      name: board.name,
      description: board.description,
      createdAt: board.createdAt.toISOString(),
      updatedAt: board.updatedAt.toISOString()
    };
  }
}

module.exports = GetBoard;