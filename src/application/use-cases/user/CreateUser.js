const User = require('../../../domain/entities/User');
const Email = require('../../../domain/value-objects/Email');
const { v4: uuidv4 } = require('uuid');

class CreateUser {
  constructor(userRepository, passwordService) {
    if (!userRepository) {
      throw new Error('userRepository es requerido');
    }
    if (!passwordService) {
      throw new Error('passwordService es requerido');
    }
    this.userRepository = userRepository;
    this.passwordService = passwordService;
  }

  async execute(input) {
    this._validateInput(input);

    let emailVO;
    try {
      emailVO = new Email(input.email);
    } catch (error) {
      throw new Error(`Email inválido: ${error.message}`);
    }

    const passwordValidation = this.passwordService.validate(input.password);
    if (!passwordValidation.valid) {
      throw new Error(`Contraseña inválida: ${passwordValidation.errors.join(', ')}`);
    }

    const emailExists = await this.userRepository.existsByEmail(emailVO.value);
    if (emailExists) {
      throw new Error('El email ya está registrado');
    }

    let hashedPassword;
    try {
      hashedPassword = await this.passwordService.hash(input.password);
    } catch (error) {
      throw new Error(`Error al procesar la contraseña: ${error.message}`);
    }

    const userId = uuidv4();
    const user = User.create(
      userId,
      emailVO.value,
      hashedPassword,
      input.name
    );

    if (!user.isValid()) {
      throw new Error('El usuario creado no es válido');
    }

    try {
      const savedUser = await this.userRepository.save(user);

      return this._toOutputDTO(savedUser);
    } catch (error) {
      throw new Error(`Error al guardar el usuario: ${error.message}`);
    }
  }

  _validateInput(input) {
    if (!input) {
      throw new Error('Los datos de entrada son requeridos');
    }

    if (!input.email) {
      throw new Error('El email es requerido');
    }

    if (!input.password) {
      throw new Error('La contraseña es requerida');
    }

    if (!input.name) {
      throw new Error('El nombre es requerido');
    }

    if (typeof input.name !== 'string' || input.name.trim().length === 0) {
      throw new Error('El nombre no puede estar vacío');
    }

    if (input.name.length > 100) {
      throw new Error('El nombre no puede exceder 100 caracteres');
    }
  }

  _toOutputDTO(user) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString()
    };
  }
}

module.exports = CreateUser;