const { DataTypes } = require('sequelize');

function defineColumnModel(sequelize) {
  const ColumnModel = sequelize.define('Column', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      comment: 'Identificador único de la columna'
    },
    boardId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'board_id',
      references: {
        model: 'boards',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      comment: 'ID del tablero al que pertenece'
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'El nombre no puede estar vacío'
        },
        len: {
          args: [1, 100],
          msg: 'El nombre debe tener entre 1 y 100 caracteres'
        }
      },
      comment: 'Nombre de la columna'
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
      comment: 'Posición de la columna en el tablero (para ordenamiento)'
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
    tableName: 'columns',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        unique: false,
        fields: ['board_id'],
        name: 'columns_board_id_index'
      },
      {
        unique: false,
        fields: ['board_id', 'position'],
        name: 'columns_board_position_index'
      },
      {
        unique: true,
        fields: ['board_id', 'name'],
        name: 'columns_board_name_unique'
      }
    ]
  });

  return ColumnModel;
}

module.exports = defineColumnModel;