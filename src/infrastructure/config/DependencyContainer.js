const database = require('./database');
const initModels = require('../persistence/sequelize/models');

const BcryptPasswordService = require('../services/BcryptPasswordService');
const JwtService = require('../services/JwtService');

const SequelizeBoardRepository = require('../persistence/sequelize/repositories/SequelizeBoardRepository');
const SequelizeUserRepository = require('../persistence/sequelize/repositories/SequelizeUserRepository');

const CreateBoard = require('../../application/use-cases/board/CreateBoard');
const GetBoard = require('../../application/use-cases/board/GetBoard');
const ListBoards = require('../../application/use-cases/board/ListBoards');
const UpdateBoard = require('../../application/use-cases/board/UpdateBoard');
const DeleteBoard = require('../../application/use-cases/board/DeleteBoard');

const CreateUser = require('../../application/use-cases/user/CreateUser');
const AuthenticateUser = require('../../application/use-cases/user/AuthenticateUser');
const GetUser = require('../../application/use-cases/user/GetUser');
const ListUsers = require('../../application/use-cases/user/ListUsers');
const UpdateUser = require('../../application/use-cases/user/UpdateUser');
const DeleteUser = require('../../application/use-cases/user/DeleteUser');
const GetUserByEmail = require('../../application/use-cases/user/GetUserByEmail');
const RefreshToken = require('../../application/use-cases/user/RefreshToken');

const BoardController = require('../../interfaces/http/controllers/BoardController');
const UserController = require('../../interfaces/http/controllers/UserController');

class DependencyContainer {
  constructor() {
    this.sequelize = null;
    this.models = null;
    this.services = {};
    this.repositories = {};
    this.useCases = {};
    this.controllers = {};
  }

  async init() {
    try {
      this.sequelize = await database.connect();

      this.models = initModels(this.sequelize);

      if (process.env.NODE_ENV === 'development') {
        await database.sync({ alter: false }); 
      }

      this._initServices();

      this._initRepositories();

      this._initUseCases();

      this._initControllers();

      console.log('Contenedor de dependencias inicializado correctamente');
    } catch (error) {
      console.error('Error al inicializar dependencias:', error);
      throw error;
    }
  }

  _initServices(){
    this.services.passwordService = new BcryptPasswordService();
    this.services.jwtService = new JwtService();
  }

  _initRepositories() {
    this.repositories.boardRepository = new SequelizeBoardRepository(
      this.models.Board
    );

    this.repositories.userRepository = new SequelizeUserRepository(
      this.models.User
    );

  }

  _initUseCases() {
    const { boardRepository, userRepository } = this.repositories;
    const { passwordService, jwtService } = this.services;

    this.useCases.createBoard = new CreateBoard(boardRepository);
    this.useCases.getBoard = new GetBoard(boardRepository);
    this.useCases.listBoards = new ListBoards(boardRepository);
    this.useCases.updateBoard = new UpdateBoard(boardRepository);
    this.useCases.deleteBoard = new DeleteBoard(boardRepository);

    this.useCases.createUser = new CreateUser(userRepository, passwordService);
    this.useCases.authenticateUser = new AuthenticateUser(userRepository, passwordService);
    this.useCases.getUser = new GetUser(userRepository);
    this.useCases.listUsers = new ListUsers(userRepository);
    this.useCases.updateUser = new UpdateUser(userRepository, passwordService);
    this.useCases.deleteUser = new DeleteUser(userRepository);
    this.useCases.getUserByEmail = new GetUserByEmail(userRepository);
    this.useCases.refreshToken = new RefreshToken(userRepository,jwtService);
  }

  _initControllers() {
    this.controllers.boardController = new BoardController(
      this.useCases.createBoard,
      this.useCases.getBoard,
      this.useCases.listBoards,
      this.useCases.updateBoard,
      this.useCases.deleteBoard
    );

    this.controllers.userController = new UserController(
      this.useCases.createUser,
      this.useCases.authenticateUser,
      this.useCases.getUser,
      this.useCases.listUsers,
      this.useCases.updateUser,
      this.useCases.deleteUser,
      this.useCases.getUserByEmail,
      this.useCases.refreshToken,
      this.services.jwtService
    )
  }

  getController(name) {
    if (!this.controllers[name]) {
      throw new Error(`Controlador ${name} no encontrado`);
    }
    return this.controllers[name];
  }

  getUseCase(name) {
    if (!this.useCases[name]) {
      throw new Error(`Caso de uso ${name} no encontrado`);
    }
    return this.useCases[name];
  }

  getRepository(name) {
    if (!this.repositories[name]) {
      throw new Error(`Repositorio ${name} no encontrado`);
    }
    return this.repositories[name];
  }

  async close() {
    await database.close();
  }
}

module.exports = new DependencyContainer();