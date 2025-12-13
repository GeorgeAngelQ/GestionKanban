const { DataTypes } = require('sequelize');

function defineBoardModel(sequelize) {
  const BoardModel = sequelize.define('Board', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      comment: 'Identificador único del tablero'
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'user_id',
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      comment: 'ID del usuario dueño del tablero'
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
      comment: 'Nombre del tablero'
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: true,
      defaultValue: '',
      validate: {
        len: {
          args: [0, 500],
          msg: 'La descripción no puede exceder 500 caracteres'
        }
      },
      comment: 'Descripción del tablero'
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
    tableName: 'boards',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        unique: false,
        fields: ['name']
      },
      {
        unique: false,
        fields: ['created_at']
      },
      {
        unique: false,
        fields: ['user_id'],
        name: 'boards_user_id_index'
      }
    ]
  });

  return BoardModel;
}

module.exports = defineBoardModel;