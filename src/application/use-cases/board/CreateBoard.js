const Board = require('../../../domain/entities/Board');
const { v4: uuidv4 } = require('uuid');

class CreateBoard {

  constructor(boardRepository, userRepository) {
    if (!boardRepository) {
      throw new Error('boardRepository es requerido');
    }
    if (!userRepository) {
      throw new Error('userRepository es requerido');
    }
    this.boardRepository = boardRepository;
    this.userRepository = userRepository;
  }

  async execute(input) {
    this._validateInput(input);

    const userExists = await this.userRepository.exists(input.userId);
    if (!userExists) {
      throw new Error('El usuario no existe');
    }

    const nameExists = await this.boardRepository.existsByName(input.name);
    if (nameExists) {
      throw new Error(`Ya existe un tablero con el nombre "${input.name}"`);
    }

    const boardId = uuidv4();
    const board = Board.create(
      boardId,
      input.name,
      input.description || '',
      input.userId
    );

    if (!board.isValid()) {
      throw new Error('El tablero creado no es válido');
    }

    try {
      const savedBoard = await this.boardRepository.save(board);

      return this._toOutputDTO(savedBoard);
    } catch (error) {
      throw new Error(`Error al guardar el tablero: ${error.message}`);
    }
  }

  _validateInput(input) {
    if (!input) {
      throw new Error('Los datos de entrada son requeridos');
    }

    if (!input.userId) {
      throw new Error('El ID del usuario es requerido');
    }

    if (!input.name) {
      throw new Error('El nombre del tablero es requerido');
    }

    if (typeof input.name !== 'string') {
      throw new Error('El nombre debe ser una cadena de texto');
    }

    if (input.name.trim().length === 0) {
      throw new Error('El nombre no puede estar vacío');
    }

    if (input.name.length > 100) {
      throw new Error('El nombre no puede exceder 100 caracteres');
    }

    if (input.description && typeof input.description !== 'string') {
      throw new Error('La descripción debe ser una cadena de texto');
    }

    if (input.description && input.description.length > 500) {
      throw new Error('La descripción no puede exceder 500 caracteres');
    }
  }

  _toOutputDTO(board) {
    return {
      id: board.id,
      userId: board.userId,
      name: board.name,
      description: board.description,
      createdAt: board.createdAt.toISOString(),
      updatedAt: board.updatedAt.toISOString()
    };
  }
}

module.exports = CreateBoard;