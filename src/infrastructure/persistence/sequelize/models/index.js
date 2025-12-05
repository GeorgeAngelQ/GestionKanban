const defineBoardModel = require('./BoardModel');
const defineUserModel = require('./UserModel');

function initModels(sequelize) {
  const Board = defineBoardModel(sequelize);
  const User = defineUserModel(sequelize);

  return {
    Board,
    User
  };
}

module.exports = initModels;