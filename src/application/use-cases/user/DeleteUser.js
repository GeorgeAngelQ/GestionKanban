class DeleteUser {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(userId) {
    if (!userId) {
      throw new Error('El ID del usuario es requerido');
    }

    const exists = await this.userRepository.exists(userId);
    if (!exists) {
      throw new Error('Usuario no encontrado');
    }

    const deleted = await this.userRepository.delete(userId);

    if (!deleted) {
      throw new Error('No se pudo eliminar el usuario');
    }

    return { success: true };
  }
}

module.exports = DeleteUser;