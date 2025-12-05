const Email = require('../../../domain/value-objects/Email');

class GetUserByEmail {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(email) {
    if (!email) {
      throw new Error('El email es requerido');
    }

    let emailVO;
    try {
      emailVO = new Email(email);
    } catch (error) {
      throw new Error('Email inválido');
    }

    const user = await this.userRepository.findByEmail(emailVO.value);

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString()
    };
  }
}

module.exports = GetUserByEmail;