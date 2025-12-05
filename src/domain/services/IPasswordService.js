class IPasswordService {

  async hash(plainPassword) {
    throw new Error('Método hash() debe ser implementado');
  }

  async compare(plainPassword, hashedPassword) {
    throw new Error('Método compare() debe ser implementado');
  }

  validate(password) {
    throw new Error('Método validate() debe ser implementado');
  }
}

module.exports = IPasswordService;