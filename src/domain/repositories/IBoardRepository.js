class IBoardRepository {
  async save(board) {
    throw new Error('Método save() debe ser implementado');
  }

  async findById(id) {
    throw new Error('Método findById() debe ser implementado');
  }

  async findAll(options = {}) {
    throw new Error('Método findAll() debe ser implementado');
  }

  async findByUserId(userId, options = {}) {
    throw new Error('Método findByUserId() debe ser implementado');
  }

  async update(board) {
    throw new Error('Método update() debe ser implementado');
  }

  async delete(id) {
    throw new Error('Método delete() debe ser implementado');
  }

  async exists(id) {
    throw new Error('Método exists() debe ser implementado');
  }

  async findByName(searchTerm) {
    throw new Error('Método findByName() debe ser implementado');
  }

  async count(filters = {}) {
    throw new Error('Método count() debe ser implementado');
  }

  async findByDateRange(startDate, endDate) {
    throw new Error('Método findByDateRange() debe ser implementado');
  }

  async existsByName(name, excludeId = null) {
    throw new Error('Método existsByName() debe ser implementado');
  }

  async countByUserId(userId) {
    throw new Error('Método countByUserId() debe ser implementado');
  }

  async findByIdWithDetails(id) {
    throw new Error('Método findByIdWithDetails() debe ser implementado');
  }
}

module.exports = IBoardRepository;