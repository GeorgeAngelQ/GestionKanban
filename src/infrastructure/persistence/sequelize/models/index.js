const defineBoardModel = require('./BoardModel');

function initModels(sequelize) {
  const Board = defineBoardModel(sequelize);
  
  // Aquí definirás Column y Task después
  // const Column = defineColumnModel(sequelize);
  // const Task = defineTaskModel(sequelize);

  // Definir asociaciones (relaciones)
  // Board.hasMany(Column, { foreignKey: 'boardId', as: 'columns' });
  // Column.belongsTo(Board, { foreignKey: 'boardId', as: 'board' });
  
  // Column.hasMany(Task, { foreignKey: 'columnId', as: 'tasks' });
  // Task.belongsTo(Column, { foreignKey: 'columnId', as: 'column' });

  return {
    Board
    // Column,
    // Task
  };
}

module.exports = initModels;