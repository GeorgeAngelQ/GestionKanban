const Email = require('../../../domain/value-objects/Email');

class UpdateUser {
  constructor(userRepository, passwordService) {
    this.userRepository = userRepository;
    this.passwordService = passwordService;
  }

  async execute(input) {
    if (!input.id) {
      throw new Error('El ID del usuario es requerido');
    }

    const user = await this.userRepository.findById(input.id);
    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    if (input.name) {
      if (typeof input.name !== 'string' || input.name.trim().length === 0) {
        throw new Error('El nombre no puede estar vacío');
      }
      user.updateName(input.name);
    }

    if (input.email) {
      let emailVO;
      try {
        emailVO = new Email(input.email);
      } catch (error) {
        throw new Error(`Email inválido: ${error.message}`);
      }

      if (emailVO.value !== user.email) {
        const emailExists = await this.userRepository.existsByEmail(
          emailVO.value,
          user.id
        );
        if (emailExists) {
          throw new Error('El email ya está registrado');
        }
        user.updateEmail(emailVO.value);
      }
    }

    if (input.password) {
      const passwordValidation = this.passwordService.validate(input.password);
      if (!passwordValidation.valid) {
        throw new Error(`Contraseña inválida: ${passwordValidation.errors.join(', ')}`);
      }

      const hashedPassword = await this.passwordService.hash(input.password);
      user.updatePassword(hashedPassword);
    }

    const updatedUser = await this.userRepository.update(user);

    return {
      id: updatedUser.id,
      email: updatedUser.email,
      name: updatedUser.name,
      createdAt: updatedUser.createdAt.toISOString(),
      updatedAt: updatedUser.updatedAt.toISOString()
    };
  }
}

module.exports = UpdateUser;