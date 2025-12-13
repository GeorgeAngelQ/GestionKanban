class TaskPriority {

  static LOW = 'LOW';
  static MEDIUM = 'MEDIUM';
  static HIGH = 'HIGH';
  static URGENT = 'URGENT';

  constructor(value) {
    if (!value) {
      throw new Error('La prioridad no puede estar vacía');
    }

    const upperValue = value.toUpperCase();

    if (!this._isValid(upperValue)) {
      throw new Error(`Prioridad inválida: ${value}. Valores permitidos: LOW, MEDIUM, HIGH, URGENT`);
    }

    Object.defineProperty(this, 'value', {
      value: upperValue,
      writable: false,
      enumerable: true,
      configurable: false
    });
  }

  _isValid(priority) {
    return [
      TaskPriority.LOW,
      TaskPriority.MEDIUM,
      TaskPriority.HIGH,
      TaskPriority.URGENT
    ].includes(priority);
  }

  isLow() {
    return this.value === TaskPriority.LOW;
  }

  isMedium() {
    return this.value === TaskPriority.MEDIUM;
  }

  isHigh() {
    return this.value === TaskPriority.HIGH;
  }

  isUrgent() {
    return this.value === TaskPriority.URGENT;
  }

  getNumericValue() {
    const priorities = {
      [TaskPriority.LOW]: 1,
      [TaskPriority.MEDIUM]: 2,
      [TaskPriority.HIGH]: 3,
      [TaskPriority.URGENT]: 4
    };
    return priorities[this.value];
  }

  equals(other) {
    if (!(other instanceof TaskPriority)) {
      return false;
    }
    return this.value === other.value;
  }

  isHigherThan(other) {
    if (!(other instanceof TaskPriority)) {
      throw new Error('Se debe comparar con otra instancia de TaskPriority');
    }
    return this.getNumericValue() > other.getNumericValue();
  }

  isLowerThan(other) {
    if (!(other instanceof TaskPriority)) {
      throw new Error('Se debe comparar con otra instancia de TaskPriority');
    }
    return this.getNumericValue() < other.getNumericValue();
  }

  toString() {
    return this.value;
  }

  toJSON() {
    return this.value;
  }

  static from(value) {
    return new TaskPriority(value);
  }

  static getAll() {
    return [
      TaskPriority.LOW,
      TaskPriority.MEDIUM,
      TaskPriority.HIGH,
      TaskPriority.URGENT
    ];
  }

  static low() {
    return new TaskPriority(TaskPriority.LOW);
  }

  static medium() {
    return new TaskPriority(TaskPriority.MEDIUM);
  }

  static high() {
    return new TaskPriority(TaskPriority.HIGH);
  }

  static urgent() {
    return new TaskPriority(TaskPriority.URGENT);
  }
}

module.exports = TaskPriority;