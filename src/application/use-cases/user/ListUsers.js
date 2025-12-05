class ListUsers {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(options = {}) {
    const users = await this.userRepository.findAll(options);

    return users.map(user => ({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString()
    }));
  }
}

module.exports = ListUsers;