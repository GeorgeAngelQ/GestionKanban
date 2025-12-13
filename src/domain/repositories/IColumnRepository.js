class IColumnRepository {

  async save(column) {
    throw new Error('Método save() debe ser implementado');
  }

  async findById(id) {
    throw new Error('Método findById() debe ser implementado');
  }

  async findByBoardId(boardId) {
    throw new Error('Método findByBoardId() debe ser implementado');
  }

  async findAll(options = {}) {
    throw new Error('Método findAll() debe ser implementado');
  }

  async update(column) {
    throw new Error('Método update() debe ser implementado');
  }

  async delete(id) {
    throw new Error('Método delete() debe ser implementado');
  }

  async exists(id) {
    throw new Error('Método exists() debe ser implementado');
  }

  async countByBoardId(boardId) {
    throw new Error('Método countByBoardId() debe ser implementado');
  }

  async reorder(boardId, positions) {
    throw new Error('Método reorder() debe ser implementado');
  }

  async getLastPosition(boardId) {
    throw new Error('Método getLastPosition() debe ser implementado');
  }

  async deleteByBoardId(boardId) {
    throw new Error('Método deleteByBoardId() debe ser implementado');
  }
}

module.exports = IColumnRepository;