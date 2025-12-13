class BoardController {
  constructor(
    createBoardUseCase,
    getBoardUseCase,
    listBoardsUseCase,
    updateBoardUseCase,
    deleteBoardUseCase,
    getBoardWithDetailsUseCase,
    getMyBoardsUseCase
  ) {
    this.createBoardUseCase = createBoardUseCase;
    this.getBoardUseCase = getBoardUseCase;
    this.listBoardsUseCase = listBoardsUseCase;
    this.updateBoardUseCase = updateBoardUseCase;
    this.deleteBoardUseCase = deleteBoardUseCase;
    this.getBoardWithDetailsUseCase = getBoardWithDetailsUseCase;
    this.getMyBoardsUseCase = getMyBoardsUseCase;
  }

  async create(req, res, next) {
    try {
      const { name, description } = req.body;
      const userId = req.user.id;
      const board = await this.createBoardUseCase.execute({
        name,
        description,
        userId
      });

      res.status(201).json({
        success: true,
        data: board,
        message: 'Tablero creado exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;

      const board = await this.getBoardUseCase.execute(id);

      res.status(200).json({
        success: true,
        data: board
      });
    } catch (error) {
      next(error);
    }
  }

  async getWithDetails(req, res, next) {
    try {
      const { id } = req.params;

      const boardDetails = await this.getBoardWithDetailsUseCase.execute(id);

      res.status(200).json({
        success: true,
        data: boardDetails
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

      const boards = await this.listBoardsUseCase.execute(options);

      res.status(200).json({
        success: true,
        data: boards,
        pagination: {
          limit: options.limit,
          offset: options.offset,
          total: boards.length
        }
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyBoards(req, res, next) {
    try {
      const userId = req.user.id;
      
      const options = {
        limit: parseInt(req.query.limit) || 100,
        offset: parseInt(req.query.offset) || 0,
        sortBy: req.query.sortBy || 'createdAt',
        order: req.query.order || 'DESC'
      };

      const boards = await this.getMyBoardsUseCase.execute(userId, options);

      res.status(200).json({
        success: true,
        data: boards
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { name, description } = req.body;

      const board = await this.updateBoardUseCase.execute({
        id,
        name,
        description
      });

      res.status(200).json({
        success: true,
        data: board,
        message: 'Tablero actualizado exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;

      await this.deleteBoardUseCase.execute(id);

      res.status(200).json({
        success: true,
        message: 'Tablero eliminado exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = BoardController;