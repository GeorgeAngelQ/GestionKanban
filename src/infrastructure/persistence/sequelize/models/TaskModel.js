const { DataTypes } = require('sequelize');

function defineTaskModel(sequelize) {
  const TaskModel = sequelize.define('Task', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      comment: 'Identificador único de la tarea'
    },
    columnId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'column_id',
      references: {
        model: 'columns',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      comment: 'ID de la columna a la que pertenece'
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'El título no puede estar vacío'
        },
        len: {
          args: [1, 200],
          msg: 'El título debe tener entre 1 y 200 caracteres'
        }
      },
      comment: 'Título de la tarea'
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: '',
      validate: {
        len: {
          args: [0, 2000],
          msg: 'La descripción no puede exceder 2000 caracteres'
        }
      },
      comment: 'Descripción de la tarea'
    },
    priority: {
      type: DataTypes.ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT'),
      allowNull: false,
      defaultValue: 'MEDIUM',
      comment: 'Prioridad de la tarea'
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: {
          args: [0],
          msg: 'La posición debe ser mayor o igual a 0'
        }
      },
      comment: 'Posición de la tarea en la columna (para ordenamiento)'
    },
    assignedTo: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'assigned_to',
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
      comment: 'ID del usuario asignado (nullable)'
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'due_date',
      comment: 'Fecha límite de la tarea (nullable)'
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'created_at',
      comment: 'Fecha de creación'
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'updated_at',
      comment: 'Fecha de última actualización'
    }
  }, {
    tableName: 'tasks',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        unique: false,
        fields: ['column_id'],
        name: 'tasks_column_id_index'
      },
      {
        unique: false,
        fields: ['column_id', 'position'],
        name: 'tasks_column_position_index'
      },
      {
        unique: false,
        fields: ['assigned_to'],
        name: 'tasks_assigned_to_index'
      },
      {
        unique: false,
        fields: ['priority'],
        name: 'tasks_priority_index'
      },
      {
        unique: false,
        fields: ['due_date'],
        name: 'tasks_due_date_index'
      }
    ]
  });

  return TaskModel;
}

module.exports = defineTaskModel;