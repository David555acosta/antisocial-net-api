'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Post extends Model {
    static associate(models) {
      Post.belongsToMany(models.Tag, {
        through: 'TagPost',
        timestamps: false,
        as: 'tags',
        foreignKey: 'idPost',
        otherKey: 'idTag'
      });
    }
  }

  Post.init({
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'La fecha de creación es obligatoria'
        },
        isDate: {
          msg: 'La fecha debe ser válida'
        }
      }
    },

    descripcion: {
      type: DataTypes.STRING(500),
      allowNull: true,
      validate: {
        len: {
          args: [1, 500],
          msg: 'La descripción debe tener entre 1 y 500 caracteres'
        },
        notEmpty: {
          msg: 'La descripción no puede estar vacía'
        }
      }
    },

    antiquity: {
      type: new DataTypes.VIRTUAL(DataTypes.NUMBER, ['created_at']),
      get() {
        return Math.floor(
          (new Date() - new Date(this.get('created_at'))) /
          (1000 * 60 * 60 * 24 * 365.25)
        );
      }
    }

  }, {
    sequelize,
    modelName: 'Post',
    timestamps: false
  });

  return Post;
};