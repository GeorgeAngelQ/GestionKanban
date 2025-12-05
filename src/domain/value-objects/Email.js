class Email {
  constructor(value) {
    if (!value) {
      throw new Error('El email no puede estar vacío');
    }

    const cleanValue = value.toLowerCase().trim();

    if (!this._isValid(cleanValue)) {
      throw new Error('El formato del email es inválido');
    }

    Object.defineProperty(this, 'value', {
      value: cleanValue,
      writable: false,
      enumerable: true,
      configurable: false
    });
  }

  _isValid(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!emailRegex.test(email)) {
      return false;
    }

    if (email.length > 254) {
      return false;
    }

    const [localPart, domain] = email.split('@');
    
    if (localPart.length > 64) {
      return false;
    }

    if (domain.length > 255) {
      return false;
    }

    return true;
  }

  getDomain() {
    return this.value.split('@')[1];
  }

  getLocalPart() {
    return this.value.split('@')[0];
  }

  equals(other) {
    if (!(other instanceof Email)) {
      return false;
    }
    return this.value === other.value;
  }

  toString() {
    return this.value;
  }

  toJSON() {
    return this.value;
  }

  static from(value) {
    return new Email(value);
  }
}

module.exports = Email;