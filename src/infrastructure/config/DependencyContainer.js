const database = require('./database');
const initModels = require('../persistence/sequelize/models');

const BcryptPasswordService = require('../services/BcryptPasswordService');
const JwtService = require('../services/JwtService');

const SequelizeBoardRepository = require('../persistence/sequelize/repositories/SequelizeBoardRepository');
const SequelizeUserRepository = require('../persistence/sequelize/repositories/SequelizeUserRepository');
const SequelizeColumnRepository = require('../persistence/sequelize/repositories/SequelizeColumnRepository');
const SequelizeTaskRepository = require('../persistence/sequelize/repositories/SequelizeTaskRepository');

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

const CreateColumn = require('../../application/use-cases/column/CreateColumn');
const GetColumn = require('../../application/use-cases/column/GetColumn');
const GetColumnsByBoard = require('../../application/use-cases/column/GetColumnsByBoard');
const UpdateColumn = require('../../application/use-cases/column/UpdateColumn');
const DeleteColumn = require('../../application/use-cases/column/DeleteColumn');
const ReorderColumns = require('../../application/use-cases/column/ReorderColumns');

const CreateTask = require('../../application/use-cases/task/CreateTask');
const GetTask = require('../../application/use-cases/task/GetTask');
const GetTasksByColumn = require('../../application/use-cases/task/GetTasksByColumn');
const UpdateTask = require('../../application/use-cases/task/UpdateTask');
const MoveTask = require('../../application/use-cases/task/MoveTask');
const DeleteTask = require('../../application/use-cases/task/DeleteTask');
const GetTasksByBoard = require('../../application/use-cases/task/GetTasksByBoard');
const GetTasksByUser = require('../../application/use-cases/task/GetTasksByUser');
const FilterTasks = require('../../application/use-cases/task/FilterTasks');
const GetOverdueTasks = require('../../application/use-cases/task/GetOverdueTasks');

const BoardController = require('../../interfaces/http/controllers/BoardController');
const UserController = require('../../interfaces/http/controllers/UserController');
const ColumnController = require('../../interfaces/http/controllers/ColumnController');
const TaskController = require('../../interfaces/http/controllers/TaskController');

const { authorizeBoardOwner } = require('../../interfaces/http/middlewares/authorize');

class DependencyContainer {
  constructor() {
    this.sequelize = null;
    this.models = null;
    this.services = {};
    this.repositories = {};
    this.useCases = {};
    this.controllers = {};
    this.middlewares = {};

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

      this._initMiddlewares();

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

    this.repositories.columnRepository = new SequelizeColumnRepository(
      this.models.Column
    );

    this.repositories.taskRepository = new SequelizeTaskRepository(
      this.models.Task,
      this.models.Column
    );

  }

  _initUseCases() {
    const { boardRepository, userRepository, columnRepository, taskRepository } = this.repositories;
    const { passwordService, jwtService } = this.services;

    this.useCases.createBoard = new CreateBoard(boardRepository, userRepository);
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

    this.useCases.createColumn = new CreateColumn(columnRepository, boardRepository);
    this.useCases.getColumn = new GetColumn(columnRepository);
    this.useCases.getColumnsByBoard = new GetColumnsByBoard(columnRepository, boardRepository);
    this.useCases.updateColumn = new UpdateColumn(columnRepository);
    this.useCases.deleteColumn = new DeleteColumn(columnRepository, taskRepository);
    this.useCases.reorderColumns = new ReorderColumns(columnRepository, boardRepository);

    this.useCases.createTask = new CreateTask(taskRepository, columnRepository, userRepository);
    this.useCases.getTask = new GetTask(taskRepository);
    this.useCases.getTasksByColumn = new GetTasksByColumn(taskRepository, columnRepository);
    this.useCases.updateTask = new UpdateTask(taskRepository, userRepository);
    this.useCases.moveTask = new MoveTask(taskRepository, columnRepository);
    this.useCases.deleteTask = new DeleteTask(taskRepository);
    this.useCases.getTasksByBoard = new GetTasksByBoard(taskRepository, boardRepository);
    this.useCases.getTasksByUser = new GetTasksByUser(taskRepository, userRepository);
    this.useCases.filterTasks = new FilterTasks(taskRepository, boardRepository);
    this.useCases.getOverdueTasks = new GetOverdueTasks(taskRepository, boardRepository);
  }

  _initMiddlewares() {
    const { boardRepository } = this.repositories;
    
    this.middlewares.authorizeBoardOwner = authorizeBoardOwner(boardRepository);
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

    this.controllers.columnController = new ColumnController(
      this.useCases.createColumn,
      this.useCases.getColumn,
      this.useCases.getColumnsByBoard,
      this.useCases.updateColumn,
      this.useCases.deleteColumn,
      this.useCases.reorderColumns
    );

    this.controllers.taskController = new TaskController(
      this.useCases.createTask,
      this.useCases.getTask,
      this.useCases.getTasksByColumn,
      this.useCases.updateTask,
      this.useCases.moveTask,
      this.useCases.deleteTask,
      this.useCases.getTasksByBoard,
      this.useCases.getTasksByUser,
      this.useCases.filterTasks,
      this.useCases.getOverdueTasks
    );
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