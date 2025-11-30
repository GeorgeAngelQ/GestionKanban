class ListBoards {
  constructor(boardRepository) {
    this.boardRepository = boardRepository;
  }

  async execute(options = {}) {
    const boards = await this.boardRepository.findAll(options);

    return boards.map(board => ({
      id: board.id,
      name: board.name,
      description: board.description,
      createdAt: board.createdAt.toISOString(),
      updatedAt: board.updatedAt.toISOString()
    }));
  }
}

module.exports = ListBoards;