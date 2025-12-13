class ITaskRepository {

  async save(task) {
    throw new Error('Método save() debe ser implementado');
  }

  async findById(id) {
    throw new Error('Método findById() debe ser implementado');
  }

  async findByColumnId(columnId) {
    throw new Error('Método findByColumnId() debe ser implementado');
  }

  async findByBoardId(boardId) {
    throw new Error('Método findByBoardId() debe ser implementado');
  }

  async findByAssignedTo(userId) {
    throw new Error('Método findByAssignedTo() debe ser implementado');
  }

  async findAll(options = {}) {
    throw new Error('Método findAll() debe ser implementado');
  }

  async update(task) {
    throw new Error('Método update() debe ser implementado');
  }

  async delete(id) {
    throw new Error('Método delete() debe ser implementado');
  }

  async exists(id) {
    throw new Error('Método exists() debe ser implementado');
  }

  async countByColumnId(columnId) {
    throw new Error('Método countByColumnId() debe ser implementado');
  }

  async findByCriteria(criteria) {
    throw new Error('Método findByCriteria() debe ser implementado');
  }

  async getLastPosition(columnId) {
    throw new Error('Método getLastPosition() debe ser implementado');
  }

  async reorder(columnId, positions) {
    throw new Error('Método reorder() debe ser implementado');
  }

  async deleteByColumnId(columnId) {
    throw new Error('Método deleteByColumnId() debe ser implementado');
  }

  async deleteByBoardId(boardId) {
    throw new Error('Método deleteByBoardId() debe ser implementado');
  }

  async findOverdue(beforeDate = new Date()) {
    throw new Error('Método findOverdue() debe ser implementado');
  }

  async searchByTitle(searchTerm, boardId = null) {
    throw new Error('Método searchByTitle() debe ser implementado');
  }
}

module.exports = ITaskRepository;