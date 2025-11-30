class UpdateBoard {
  constructor(boardRepository) {
    this.boardRepository = boardRepository;
  }

  async execute(input) {
    if (!input.id) {
      throw new Error('El ID del tablero es requerido');
    }

    const board = await this.boardRepository.findById(input.id);
    if (!board) {
      throw new Error('Tablero no encontrado');
    }

    if (input.name && input.name !== board.name) {
      const nameExists = await this.boardRepository.existsByName(
        input.name,
        input.id
      );
      if (nameExists) {
        throw new Error(`Ya existe un tablero con el nombre "${input.name}"`);
      }
    }

    if (input.name) {
      board.updateName(input.name);
    }

    if (input.description !== undefined) {
      board.updateDescription(input.description);
    }

    const updatedBoard = await this.boardRepository.update(board);

    return {
      id: updatedBoard.id,
      name: updatedBoard.name,
      description: updatedBoard.description,
      createdAt: updatedBoard.createdAt.toISOString(),
      updatedAt: updatedBoard.updatedAt.toISOString()
    };
  }
}

module.exports = UpdateBoard;