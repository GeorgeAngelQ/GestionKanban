const bcrypt = require('bcrypt');
const IPasswordService = require('../../domain/services/IPasswordService');

class BcryptPasswordService extends IPasswordService {
  constructor() {
    super();
    this.saltRounds = 10;
  }

  async hash(plainPassword) {
    if (!plainPassword || typeof plainPassword !== 'string') {
      throw new Error('La contraseña debe ser una cadena de texto');
    }

    try {
      const hashedPassword = await bcrypt.hash(plainPassword, this.saltRounds);
      return hashedPassword;
    } catch (error) {
      throw new Error(`Error al hashear la contraseña: ${error.message}`);
    }
  }

  async compare(plainPassword, hashedPassword) {
    if (!plainPassword || typeof plainPassword !== 'string') {
      throw new Error('La contraseña debe ser una cadena de texto');
    }

    if (!hashedPassword || typeof hashedPassword !== 'string') {
      throw new Error('El hash debe ser una cadena de texto');
    }

    try {
      const matches = await bcrypt.compare(plainPassword, hashedPassword);
      return matches;
    } catch (error) {
      throw new Error(`Error al comparar contraseñas: ${error.message}`);
    }
  }

  validate(password) {
    const errors = [];

    if (!password) {
      errors.push('La contraseña es requerida');
      return { valid: false, errors };
    }

    if (typeof password !== 'string') {
      errors.push('La contraseña debe ser una cadena de texto');
      return { valid: false, errors };
    }

    if (password.length < 8) {
      errors.push('La contraseña debe tener al menos 8 caracteres');
    }

    if (password.length > 72) {
      errors.push('La contraseña no puede exceder 72 caracteres');
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('La contraseña debe contener al menos una letra mayúscula');
    }

    if (!/[a-z]/.test(password)) {
      errors.push('La contraseña debe contener al menos una letra minúscula');
    }

    if (!/\d/.test(password)) {
      errors.push('La contraseña debe contener al menos un número');
    }

    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('La contraseña debe contener al menos un carácter especial');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }
}

module.exports = BcryptPasswordService;