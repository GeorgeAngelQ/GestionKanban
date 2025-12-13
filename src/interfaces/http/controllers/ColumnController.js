class ColumnController {
  constructor(
    createColumnUseCase,
    getColumnUseCase,
    getColumnsByBoardUseCase,
    updateColumnUseCase,
    deleteColumnUseCase,
    reorderColumnsUseCase
  ) {
    this.createColumnUseCase = createColumnUseCase;
    this.getColumnUseCase = getColumnUseCase;
    this.getColumnsByBoardUseCase = getColumnsByBoardUseCase;
    this.updateColumnUseCase = updateColumnUseCase;
    this.deleteColumnUseCase = deleteColumnUseCase;
    this.reorderColumnsUseCase = reorderColumnsUseCase;
  }

  async create(req, res, next) {
    try {
      const { boardId } = req.params;
      const { name } = req.body;

      const column = await this.createColumnUseCase.execute({
        boardId,
        name
      });

      res.status(201).json({
        success: true,
        data: column,
        message: 'Columna creada exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;

      const column = await this.getColumnUseCase.execute(id);

      res.status(200).json({
        success: true,
        data: column
      });
    } catch (error) {
      next(error);
    }
  }

  async getByBoard(req, res, next) {
    try {
      const { boardId } = req.params;

      const columns = await this.getColumnsByBoardUseCase.execute(boardId);

      res.status(200).json({
        success: true,
        data: columns
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { name } = req.body;

      const column = await this.updateColumnUseCase.execute({
        id,
        name
      });

      res.status(200).json({
        success: true,
        data: column,
        message: 'Columna actualizada exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;

      await this.deleteColumnUseCase.execute(id);

      res.status(200).json({
        success: true,
        message: 'Columna eliminada exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async reorder(req, res, next) {
    try {
      const { boardId } = req.params;
      const { positions } = req.body;

      const columns = await this.reorderColumnsUseCase.execute({
        boardId,
        positions
      });

      res.status(200).json({
        success: true,
        data: columns,
        message: 'Columnas reordenadas exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ColumnController;