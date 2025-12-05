class RefreshToken {
  constructor(userRepository, jwtService) {
    if (!userRepository) {
      throw new Error('userRepository es requerido');
    }
    if (!jwtService) {
      throw new Error('jwtService es requerido');
    }
    this.userRepository = userRepository;
    this.jwtService = jwtService;
  }

  async execute(input) {
    if (!input || !input.refreshToken) {
      throw new Error('Refresh token es requerido');
    }

    let decoded;
    try {
      decoded = this.jwtService.verifyRefreshToken(input.refreshToken);
    } catch (error) {
      throw new Error('Refresh token inválido o expirado');
    }

    const user = await this.userRepository.findById(decoded.userId);
    
    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    const tokens = this.jwtService.generateTokens({
      userId: user.id,
      email: user.email
    });

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  }
}

module.exports = RefreshToken;