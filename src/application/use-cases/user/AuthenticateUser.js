const Email = require('../../../domain/value-objects/Email');

class AuthenticateUser {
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
      throw new Error('Credenciales inválidas');
    }

    const user = await this.userRepository.findByEmail(emailVO.value);
    
    if (!user) {
      throw new Error('Credenciales inválidas');
    }

    let passwordMatches;
    try {
      passwordMatches = await this.passwordService.compare(
        input.password,
        user.password
      );
    } catch (error) {
      throw new Error('Error al verificar credenciales');
    }

    if (!passwordMatches) {
      throw new Error('Credenciales inválidas');
    }

    return this._toOutputDTO(user);
  }

  _validateInput(input) {
    if (!input) {
      throw new Error('Las credenciales son requeridas');
    }

    if (!input.email || typeof input.email !== 'string') {
      throw new Error('El email es requerido');
    }

    if (!input.password || typeof input.password !== 'string') {
      throw new Error('La contraseña es requerida');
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

module.exports = AuthenticateUser;