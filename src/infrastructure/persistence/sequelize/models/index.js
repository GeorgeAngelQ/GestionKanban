const defineBoardModel = require('./BoardModel');
const defineUserModel = require('./UserModel');
const defineColumnModel = require('./ColumnModel');
const defineTaskModel = require('./TaskModel');

function initModels(sequelize) {
  const Board = defineBoardModel(sequelize);
  const User = defineUserModel(sequelize);
  const Column = defineColumnModel(sequelize);
  const Task = defineTaskModel(sequelize);

  User.hasMany(Board, {
    foreignKey: 'userId',
    as: 'ownedBoards',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  });

  Board.belongsTo(User, {
    foreignKey: 'userId',
    as: 'owner'
  });
  
  Board.hasMany(Column, {
    foreignKey: 'boardId',
    as: 'columns',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  });

  Column.belongsTo(Board, {
    foreignKey: 'boardId',
    as: 'board'
  });

  Column.hasMany(Task, {
    foreignKey: 'columnId',
    as: 'tasks',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  });

  Task.belongsTo(Column, {
    foreignKey: 'columnId',
    as: 'column'
  });

  User.hasMany(Task, {
    foreignKey: 'assignedTo',
    as: 'assignedTasks',
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE'
  });

  Task.belongsTo(User, {
    foreignKey: 'assignedTo',
    as: 'assignee'
  });
  
  return {
    Board,
    User,
    Column,
    Task
  };
}

module.exports = initModels;