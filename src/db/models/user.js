'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // Usuarios que siguen a este usuario
      if (models.Follower) {
        User.hasMany(models.Follower, {
          foreignKey: 'followedId',
          as: 'followers',
          onDelete: 'CASCADE'
        });

        User.hasMany(models.Follower, {
          foreignKey: 'followerId',
          as: 'following',
          onDelete: 'CASCADE'
        });
      }

      // Relación con Post: Un usuario tiene muchos posts
      if (models.Post) {
        User.hasMany(models.Post, {
          foreignKey: 'userId',
          as: 'posts',
          onDelete: 'CASCADE'
        });
      }

      // Relación con Comment: Protegida para evitar undefined si el modelo no ha cargado
      if (models.Comment) {
        User.hasMany(models.Comment, {
          foreignKey: 'idUser',
          as: 'comments',
          onDelete: 'CASCADE'
        });
      }
    }
  }

  User.init({
    nickName: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'User',
    timestamps: false
  });

  return User;
};