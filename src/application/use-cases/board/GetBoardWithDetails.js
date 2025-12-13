class GetBoardWithDetails {
  constructor(boardRepository) {
    this.boardRepository = boardRepository;
  }

  async execute(boardId) {
    if (!boardId) {
      throw new Error('El ID del tablero es requerido');
    }

    const boardWithDetails = await this.boardRepository.findByIdWithDetails(boardId);

    if (!boardWithDetails) {
      throw new Error('Tablero no encontrado');
    }

    return boardWithDetails;
  }
}

module.exports = GetBoardWithDetails;