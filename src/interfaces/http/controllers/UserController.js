class UserController {
  constructor(
    createUserUseCase,
    authenticateUserUseCase,
    getUserUseCase,
    listUsersUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    getUserByEmailUseCase,
    refreshTokenUseCase,
    jwtService
  ) {
    this.createUserUseCase = createUserUseCase;
    this.authenticateUserUseCase = authenticateUserUseCase;
    this.getUserUseCase = getUserUseCase;
    this.listUsersUseCase = listUsersUseCase;
    this.updateUserUseCase = updateUserUseCase;
    this.deleteUserUseCase = deleteUserUseCase;
    this.getUserByEmailUseCase = getUserByEmailUseCase;
    this.refreshTokenUseCase = refreshTokenUseCase;
    this.jwtService = jwtService;
  }

  async register(req, res, next) {
    try {
      const { email, password, name } = req.body;

      const user = await this.createUserUseCase.execute({
        email,
        password,
        name
      });
       const tokens = this.jwtService.generateTokens({
        userId: user.id,
        email: user.email
      });

      res.status(201).json({
        success: true,
        data: {
          user,
          ...tokens
        },
        message: 'Usuario registrado exitosamente'
      });

    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const user = await this.authenticateUserUseCase.execute({
        email,
        password
      });

      const tokens = this.jwtService.generateTokens({
        userId: user.id,
        email: user.email
      });

      res.status(200).json({
        success: true,
        data: {
          user,
          ...tokens
        },
        message: 'Autenticación exitosa'
      });
    } catch (error) {
      next(error);
    }
  }

  async refreshToken(req, res, next) {
    try {
      const { refreshToken } = req.body;

      const result = await this.refreshTokenUseCase.execute({ refreshToken });

      res.status(200).json({
        success: true,
        data: result,
        message: 'Token refrescado exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;

      const user = await this.getUserUseCase.execute(id);

      res.status(200).json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async getByEmail(req, res, next) {
    try {
      const { email } = req.params;

      const user = await this.getUserByEmailUseCase.execute(email);

      res.status(200).json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const options = {
        limit: parseInt(req.query.limit) || 100,
        offset: parseInt(req.query.offset) || 0,
        sortBy: req.query.sortBy || 'createdAt',
        order: req.query.order || 'DESC'
      };

      const users = await this.listUsersUseCase.execute(options);

      res.status(200).json({
        success: true,
        data: users,
        pagination: {
          limit: options.limit,
          offset: options.offset,
          total: users.length
        }
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { name, email, password } = req.body;

      const user = await this.updateUserUseCase.execute({
        id,
        name,
        email,
        password
      });

      res.status(200).json({
        success: true,
        data: user,
        message: 'Usuario actualizado exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;

      await this.deleteUserUseCase.execute(id);

      res.status(200).json({
        success: true,
        message: 'Usuario eliminado exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req, res, next) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          success: false,
          error: {
            message: 'No autenticado'
          }
        });
      }

      const user = await this.getUserUseCase.execute(userId);

      res.status(200).json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          success: false,
          error: {
            message: 'No autenticado'
          }
        });
      }

      const { name, email, password } = req.body;

      const user = await this.updateUserUseCase.execute({
        id: userId,
        name,
        email,
        password
      });

      res.status(200).json({
        success: true,
        data: user,
        message: 'Perfil actualizado exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;