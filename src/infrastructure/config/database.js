const { Sequelize } = require('sequelize');

class Database {
  constructor() {
    this.sequelize = null;
  }

  async connect() {
    try {
      this.sequelize = new Sequelize(
        process.env.DB_NAME,
        process.env.DB_USER,
        process.env.DB_PASSWORD,
        {
          host: process.env.DB_HOST,
          port: process.env.DB_PORT,
          dialect: 'postgres',
          logging: false,
          pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
          },
          define: {
            timestamps: true,
            underscored: true,
            freezeTableName: true
          }
        }
      );

      await this.sequelize.authenticate();
      console.log('Conexión a PostgreSQL establecida correctamente');

      return this.sequelize;
    } catch (error) {
      console.error('Error al conectar con PostgreSQL:', error);
      throw error;
    }
  }

  async sync(options = {}) {
    try {
      await this.sequelize.sync(options);
      console.log('Modelos sincronizados con la base de datos');
    } catch (error) {
      console.error('Error al sincronizar modelos:', error);
      throw error;
    }
  }

  async close() {
    if (this.sequelize) {
      await this.sequelize.close();
      console.log('Conexión a PostgreSQL cerrada');
    }
  }

  getInstance() {
    if (!this.sequelize) {
      throw new Error('La base de datos no ha sido inicializada');
    }
    return this.sequelize;
  }
}

module.exports = new Database();

