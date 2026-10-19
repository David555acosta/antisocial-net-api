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
        otherKey: 'idTag'})

      Post.hasMany(models.PostImage, {
        foreignKey: 'idPost',
        as: 'images'
      });

      // Relación con User: Un post pertenece a un usuario
      Post.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
      // Comment se carga recién cuando existe User (ver models/index.js); el guard se puede quitar entonces.
      if (models.Comment) {
        Post.hasMany(models.Comment, { foreignKey: 'idPost', as: 'comments' });
      }
    }


  }

  Post.init({
    created_at: DataTypes.DATE,
    descripcion: DataTypes.STRING,
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    antiquity: {
      type: new DataTypes.VIRTUAL(DataTypes.NUMBER, ["created_at"]),
      get: function () {
        return Math.floor(
          (new Date() - new Date(this.get("created_at")))
          / (1000 * 60 * 60 * 24 * 365.25)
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