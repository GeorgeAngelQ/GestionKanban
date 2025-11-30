const database = require('./database');
const initModels = require('../persistence/sequelize/models');

const SequelizeBoardRepository = require('../persistence/sequelize/repositories/SequelizeBoardRepository');

const CreateBoard = require('../../application/use-cases/board/CreateBoard');
const GetBoard = require('../../application/use-cases/board/GetBoard');
const ListBoards = require('../../application/use-cases/board/ListBoards');
const UpdateBoard = require('../../application/use-cases/board/UpdateBoard');
const DeleteBoard = require('../../application/use-cases/board/DeleteBoard');

const BoardController = require('../../interfaces/http/controllers/BoardController');

class DependencyContainer {
  constructor() {
    this.sequelize = null;
    this.models = null;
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

      this._initRepositories();

      this._initUseCases();

      this._initControllers();

      console.log('Contenedor de dependencias inicializado correctamente');
    } catch (error) {
      console.error('Error al inicializar dependencias:', error);
      throw error;
    }
  }

  _initRepositories() {
    this.repositories.boardRepository = new SequelizeBoardRepository(
      this.models.Board
    );

    // this.repositories.columnRepository = new SequelizeColumnRepository(this.models.Column);
    // this.repositories.taskRepository = new SequelizeTaskRepository(this.models.Task);
  }

  _initUseCases() {
    const { boardRepository } = this.repositories;

    this.useCases.createBoard = new CreateBoard(boardRepository);
    this.useCases.getBoard = new GetBoard(boardRepository);
    this.useCases.listBoards = new ListBoards(boardRepository);
    this.useCases.updateBoard = new UpdateBoard(boardRepository);
    this.useCases.deleteBoard = new DeleteBoard(boardRepository);

    // this.useCases.createColumn = new CreateColumn(columnRepository, boardRepository);
    // this.useCases.createTask = new CreateTask(taskRepository, columnRepository);
  }

  _initControllers() {
    this.controllers.boardController = new BoardController(
      this.useCases.createBoard,
      this.useCases.getBoard,
      this.useCases.listBoards,
      this.useCases.updateBoard,
      this.useCases.deleteBoard
    );

    // this.controllers.columnController = new ColumnController(...);
    // this.controllers.taskController = new TaskController(...);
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