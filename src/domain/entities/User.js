class User {
  constructor(id, email, password, name, createdAt, updatedAt) {
    if (!id) {
      throw new Error('El ID del usuario es obligatorio');
    }

    if (!email) {
      throw new Error('El email es obligatorio');
    }

    if (!password) {
      throw new Error('La contraseña es obligatoria');
    }

    if (!name || name.trim().length === 0) {
      throw new Error('El nombre del usuario no puede estar vacío');
    }

    if (!this._isValidEmail(email)) {
      throw new Error('El formato del email es inválido');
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

    this.email = email.toLowerCase().trim();
    this.password = password;
    this.name = name.trim();
    this.updatedAt = updatedAt || new Date();
  }

  updateName(newName) {
    if (!newName || newName.trim().length === 0) {
      throw new Error('El nombre no puede estar vacío');
    }

    if (newName.length > 100) {
      throw new Error('El nombre no puede exceder 100 caracteres');
    }

    this.name = newName.trim();
    this.updatedAt = new Date();
  }

  updateEmail(newEmail) {
    if (!newEmail) {
      throw new Error('El email no puede estar vacío');
    }

    if (!this._isValidEmail(newEmail)) {
      throw new Error('El formato del email es inválido');
    }

    this.email = newEmail.toLowerCase().trim();
    this.updatedAt = new Date();
  }

  updatePassword(hashedPassword) {
    if (!hashedPassword) {
      throw new Error('La contraseña no puede estar vacía');
    }

    this.password = hashedPassword;
    this.updatedAt = new Date();
  }

  isValid() {
    return (
      this.id &&
      this.email &&
      this._isValidEmail(this.email) &&
      this.password &&
      this.name &&
      this.name.trim().length > 0 &&
      this.createdAt instanceof Date &&
      this.updatedAt instanceof Date
    );
  }

  _isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  toJSON() {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString()
    };
  }

  toDatabase() {
    return {
      id: this.id,
      email: this.email,
      password: this.password,
      name: this.name,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  static fromJSON(data) {
    return new User(
      data.id,
      data.email,
      data.password,
      data.name,
      data.createdAt ? new Date(data.createdAt) : undefined,
      data.updatedAt ? new Date(data.updatedAt) : undefined
    );
  }

  static create(id, email, hashedPassword, name) {
    const now = new Date();
    return new User(id, email, hashedPassword, name, now, now);
  }
}

module.exports = User;