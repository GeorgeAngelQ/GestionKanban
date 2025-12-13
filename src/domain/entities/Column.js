class Column {

  constructor(id, boardId, name, position, createdAt, updatedAt) {

    if (!id) {
      throw new Error('El ID de la columna es obligatorio');
    }

    if (!boardId) {
      throw new Error('El ID del tablero es obligatorio');
    }

    if (!name || name.trim().length === 0) {
      throw new Error('El nombre de la columna no puede estar vacío');
    }

    if (position < 0) {
      throw new Error('La posición debe ser mayor o igual a 0');
    }

    Object.defineProperty(this, 'id', {
      value: id,
      writable: false,
      enumerable: true,
      configurable: false
    });

    Object.defineProperty(this, 'boardId', {
      value: boardId,
      writable: false,
      enumerable: true,
      configurable: false
    });

    Object.defineProperty(this, 'createdAt', {
      value: createdAt || new Date(),
      writable: false,
      enumerable: true,
      configurable: false
    });

    this.name = name.trim();
    this.position = position;
    this.updatedAt = updatedAt || new Date();
  }

  updateName(newName) {
    if (!newName || newName.trim().length === 0) {
      throw new Error('El nombre de la columna no puede estar vacío');
    }

    if (newName.length > 100) {
      throw new Error('El nombre no puede exceder 100 caracteres');
    }

    this.name = newName.trim();
    this.updatedAt = new Date();
  }

  updatePosition(newPosition) {
    if (newPosition < 0) {
      throw new Error('La posición debe ser mayor o igual a 0');
    }

    if (!Number.isInteger(newPosition)) {
      throw new Error('La posición debe ser un número entero');
    }

    this.position = newPosition;
    this.updatedAt = new Date();
  }

  moveTo(newPosition) {
    this.updatePosition(newPosition);
  }

  isValid() {
    return (
      this.id &&
      this.boardId &&
      this.name &&
      this.name.trim().length > 0 &&
      this.position >= 0 &&
      Number.isInteger(this.position) &&
      this.createdAt instanceof Date &&
      this.updatedAt instanceof Date
    );
  }

  toJSON() {
    return {
      id: this.id,
      boardId: this.boardId,
      name: this.name,
      position: this.position,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString()
    };
  }

  static fromJSON(data) {
    return new Column(
      data.id,
      data.boardId,
      data.name,
      data.position,
      data.createdAt ? new Date(data.createdAt) : undefined,
      data.updatedAt ? new Date(data.updatedAt) : undefined
    );
  }

  static create(id, boardId, name, position) {
    const now = new Date();
    return new Column(id, boardId, name, position, now, now);
  }
}

module.exports = Column;