const Column = require('../../../domain/entities/Column');
const { v4: uuidv4 } = require('uuid');

class CreateColumn {
  constructor(columnRepository, boardRepository) {
    if (!columnRepository) {
      throw new Error('columnRepository es requerido');
    }
    if (!boardRepository) {
      throw new Error('boardRepository es requerido');
    }
    this.columnRepository = columnRepository;
    this.boardRepository = boardRepository;
  }

  async execute(input) {
    
    this._validateInput(input);

    const boardExists = await this.boardRepository.exists(input.boardId);
    if (!boardExists) {
      throw new Error('El tablero no existe');
    }

    const existingColumn = await this.columnRepository.findByBoardIdAndName(
      input.boardId,
      input.name
    );
    if (existingColumn) {
      throw new Error(`Ya existe una columna con el nombre "${input.name}" en este tablero`);
    }

    const maxPosition = await this.columnRepository.getMaxPosition(input.boardId);
    const newPosition = maxPosition + 1;

    const columnId = uuidv4();
    const column = Column.create(
      columnId,
      input.boardId,
      input.name,
      newPosition
    );

    try {
      const savedColumn = await this.columnRepository.save(column);
      return this._toOutputDTO(savedColumn);
    } catch (error) {
      throw new Error(`Error al guardar la columna: ${error.message}`);
    }
  }

  _validateInput(input) {
    if (!input) {
      throw new Error('Los datos de entrada son requeridos');
    }

    if (!input.boardId) {
      throw new Error('El ID del tablero es requerido');
    }

    if (!input.name) {
      throw new Error('El nombre de la columna es requerido');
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
  }

  _toOutputDTO(column) {
    return {
      id: column.id,
      boardId: column.boardId,
      name: column.name,
      position: column.position,
      createdAt: column.createdAt.toISOString(),
      updatedAt: column.updatedAt.toISOString()
    };
  }
}

module.exports = CreateColumn;