class TaskController {
  constructor(
    createTaskUseCase,
    getTaskUseCase,
    getTasksByColumnUseCase,
    updateTaskUseCase,
    moveTaskUseCase,
    deleteTaskUseCase,
    getTasksByBoardUseCase,
    getTasksByUserUseCase,
    filterTasksUseCase,
    getOverdueTasksUseCase
  ) {
    this.createTaskUseCase = createTaskUseCase;
    this.getTaskUseCase = getTaskUseCase;
    this.getTasksByColumnUseCase = getTasksByColumnUseCase;
    this.updateTaskUseCase = updateTaskUseCase;
    this.moveTaskUseCase = moveTaskUseCase;
    this.deleteTaskUseCase = deleteTaskUseCase;
    this.getTasksByBoardUseCase = getTasksByBoardUseCase;
    this.getTasksByUserUseCase = getTasksByUserUseCase;
    this.filterTasksUseCase = filterTasksUseCase;
    this.getOverdueTasksUseCase = getOverdueTasksUseCase;
  }

  async create(req, res, next) {
    try {
      const { columnId } = req.params;
      const { title, description, priority, assignedTo, dueDate } = req.body;

      const task = await this.createTaskUseCase.execute({
        columnId,
        title,
        description,
        priority,
        assignedTo,
        dueDate
      });

      res.status(201).json({
        success: true,
        data: task,
        message: 'Tarea creada exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;

      const task = await this.getTaskUseCase.execute(id);

      res.status(200).json({
        success: true,
        data: task
      });
    } catch (error) {
      next(error);
    }
  }

  async getByColumn(req, res, next) {
    try {
      const { columnId } = req.params;

      const tasks = await this.getTasksByColumnUseCase.execute(columnId);

      res.status(200).json({
        success: true,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  }

  async getByBoard(req, res, next) {
    try {
      const { boardId } = req.params;

      const tasks = await this.getTasksByBoardUseCase.execute(boardId);

      res.status(200).json({
        success: true,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyTasks(req, res, next) {
    try {
      const userId = req.user.id;

      const tasks = await this.getTasksByUserUseCase.execute(userId);

      res.status(200).json({
        success: true,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  }

  async filter(req, res, next) {
    try {
      const filters = {
        boardId: req.query.boardId,
        columnId: req.query.columnId,
        assignedTo: req.query.assignedTo,
        priority: req.query.priority,
        dueDateFrom: req.query.dueDateFrom,
        dueDateTo: req.query.dueDateTo,
        searchTerm: req.query.searchTerm
      };

      Object.keys(filters).forEach(key => {
        if (filters[key] === undefined || filters[key] === null || filters[key] === '') {
          delete filters[key];
        }
      });

      const tasks = await this.filterTasksUseCase.execute(filters);

      res.status(200).json({
        success: true,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  }

  async getOverdue(req, res, next) {
    try {
      const boardId = req.query.boardId || null;

      const tasks = await this.getOverdueTasksUseCase.execute(boardId);

      res.status(200).json({
        success: true,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  }
  
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { title, description, priority, assignedTo, dueDate } = req.body;

      const task = await this.updateTaskUseCase.execute({
        id,
        title,
        description,
        priority,
        assignedTo,
        dueDate
      });

      res.status(200).json({
        success: true,
        data: task,
        message: 'Tarea actualizada exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async move(req, res, next) {
    try {
      const { id } = req.params;
      const { targetColumnId, targetPosition } = req.body;

      const task = await this.moveTaskUseCase.execute({
        taskId: id,
        targetColumnId,
        targetPosition
      });

      res.status(200).json({
        success: true,
        data: task,
        message: 'Tarea movida exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;

      await this.deleteTaskUseCase.execute(id);

      res.status(200).json({
        success: true,
        message: 'Tarea eliminada exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = TaskController;