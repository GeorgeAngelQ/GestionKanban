class DeleteBoard {
  constructor(boardRepository) {
    this.boardRepository = boardRepository;
  }

  async execute(id) {
    if (!id) {
      throw new Error('El ID del tablero es requerido');
    }

    const exists = await this.boardRepository.exists(id);
    if (!exists) {
      throw new Error('Tablero no encontrado');
    }

    const deleted = await this.boardRepository.delete(id);

    if (!deleted) {
      throw new Error('No se pudo eliminar el tablero');
    }

    return { success: true };
  }
}

module.exports = DeleteBoard;