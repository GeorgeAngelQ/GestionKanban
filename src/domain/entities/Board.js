class Board {
  constructor(id, name, description, userId, createdAt, updatedAt) {
    if (!id) {
      throw new Error("El ID del tablero es obligatorio");
    }
    if(!name || name.trim().length === 0){
        throw new Error('El nombre del tablero no puede estar vacío');
    }
    if(name.length > 100){
        throw new Error('El nombre del tablero no puede exceder 100 caracteres');
    }
    if (!userId) {
      throw new Error('El ID del usuario (owner) es obligatorio');
    }
    Object.defineProperty(this, 'id', {
      value: id,
      writable: false,
      enumerable: true,
      configurable: false
    });
    Object.defineProperty(this, 'userId', {
      value: userId,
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
    this.description = description ? description.trim() : '';
    this.updatedAt = updatedAt || new Date();
  }

  updateName(newName) {
    if (!newName || newName.trim().length === 0) {
      throw new Error('El nombre del tablero no puede estar vacío');
    }

    if (newName.length > 100) {
      throw new Error('El nombre del tablero no puede exceder 100 caracteres');
    }

    this.name = newName.trim();
    this.updatedAt = new Date();
  }
  updateDescription(newDescription) {
    if (newDescription && newDescription.length > 500) {
      throw new Error('La descripción no puede exceder 500 caracteres');
    }

    this.description = newDescription ? newDescription.trim() : '';
    this.updatedAt = new Date();
  }
  isOwner(userId) {
    return this.userId === userId;
  }
  isValid() {
    return (
      this.id &&
      this.userId &&
      this.name &&
      this.name.trim().length > 0 &&
      this.name.length <= 100 &&
      this.createdAt instanceof Date &&
      this.updatedAt instanceof Date
    );
  }
  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      name: this.name,
      description: this.description,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString()
    };
  }
  static fromJSON(data) {
    return new Board(
      data.id,
      data.name,
      data.description,
      data.userId,
      data.createdAt ? new Date(data.createdAt) : undefined,
      data.updatedAt ? new Date(data.updatedAt) : undefined
    );
  }
  static create(id, name, description, userId) {
    const now = new Date();
    return new Board(id, name, description, userId, now, now);
  }
}
module.exports = Board;