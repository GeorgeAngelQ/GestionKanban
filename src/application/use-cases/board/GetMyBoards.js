class GetMyBoards {
  constructor(boardRepository) {
    this.boardRepository = boardRepository;
  }

  async execute(userId, options = {}) {
    if (!userId) {
      throw new Error('El ID del usuario es requerido');
    }

    const boards = await this.boardRepository.findByUserId(userId, options);

    return boards.map(board => ({
      id: board.id,
      userId: board.userId,
      name: board.name,
      description: board.description,
      createdAt: board.createdAt.toISOString(),
      updatedAt: board.updatedAt.toISOString()
    }));
  }
}

module.exports = GetMyBoards;