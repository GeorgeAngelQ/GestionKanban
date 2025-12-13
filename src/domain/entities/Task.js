class Task {
  constructor(
    id,
    columnId,
    title,
    description,
    priority,
    position,
    assignedTo,
    dueDate,
    createdAt,
    updatedAt
  ) {

    if (!id) {
      throw new Error('El ID de la tarea es obligatorio');
    }

    if (!columnId) {
      throw new Error('El ID de la columna es obligatorio');
    }

    if (!title || title.trim().length === 0) {
      throw new Error('El título de la tarea no puede estar vacío');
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

    Object.defineProperty(this, 'createdAt', {
      value: createdAt || new Date(),
      writable: false,
      enumerable: true,
      configurable: false
    });

    this.columnId = columnId;
    this.title = title.trim();
    this.description = description ? description.trim() : '';
    this.priority = priority || 'MEDIUM';
    this.position = position;
    this.assignedTo = assignedTo || null;
    this.dueDate = dueDate || null;
    this.updatedAt = updatedAt || new Date();
  }

  updateTitle(newTitle) {
    if (!newTitle || newTitle.trim().length === 0) {
      throw new Error('El título no puede estar vacío');
    }

    if (newTitle.length > 200) {
      throw new Error('El título no puede exceder 200 caracteres');
    }

    this.title = newTitle.trim();
    this.updatedAt = new Date();
  }

  updateDescription(newDescription) {
    if (newDescription && newDescription.length > 2000) {
      throw new Error('La descripción no puede exceder 2000 caracteres');
    }

    this.description = newDescription ? newDescription.trim() : '';
    this.updatedAt = new Date();
  }

  updatePriority(newPriority) {
    const validPriorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
    
    if (!validPriorities.includes(newPriority)) {
      throw new Error('Prioridad inválida. Valores permitidos: LOW, MEDIUM, HIGH, URGENT');
    }

    this.priority = newPriority;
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

  moveToColumn(newColumnId, newPosition) {
    if (!newColumnId) {
      throw new Error('El ID de la columna destino es obligatorio');
    }

    if (newPosition < 0) {
      throw new Error('La posición debe ser mayor o igual a 0');
    }

    this.columnId = newColumnId;
    this.position = newPosition;
    this.updatedAt = new Date();
  }

  assignTo(userId) {
    this.assignedTo = userId;
    this.updatedAt = new Date();
  }

  unassign() {
    this.assignedTo = null;
    this.updatedAt = new Date();
  }

  setDueDate(date) {
    if (date && !(date instanceof Date)) {
      date = new Date(date);
    }

    if (date && isNaN(date.getTime())) {
      throw new Error('Fecha inválida');
    }

    this.dueDate = date;
    this.updatedAt = new Date();
  }

  isOverdue() {
    if (!this.dueDate) {
      return false;
    }

    return new Date() > new Date(this.dueDate);
  }

  isValid() {
    return (
      this.id &&
      this.columnId &&
      this.title &&
      this.title.trim().length > 0 &&
      this.position >= 0 &&
      Number.isInteger(this.position) &&
      ['LOW', 'MEDIUM', 'HIGH', 'URGENT'].includes(this.priority) &&
      this.createdAt instanceof Date &&
      this.updatedAt instanceof Date
    );
  }

  toJSON() {
    return {
      id: this.id,
      columnId: this.columnId,
      title: this.title,
      description: this.description,
      priority: this.priority,
      position: this.position,
      assignedTo: this.assignedTo,
      dueDate: this.dueDate ? this.dueDate.toISOString() : null,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString()
    };
  }

  static fromJSON(data) {
    return new Task(
      data.id,
      data.columnId,
      data.title,
      data.description,
      data.priority,
      data.position,
      data.assignedTo,
      data.dueDate ? new Date(data.dueDate) : null,
      data.createdAt ? new Date(data.createdAt) : undefined,
      data.updatedAt ? new Date(data.updatedAt) : undefined
    );
  }

  static create(id, columnId, title, description, priority, position) {
    const now = new Date();
    return new Task(
      id,
      columnId,
      title,
      description,
      priority,
      position,
      null, // assignedTo
      null, // dueDate
      now,
      now
    );
  }
}

module.exports = Task;