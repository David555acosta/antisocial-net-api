const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // Usuarios que siguen a este usuario
      User.hasMany(models.Follower, {
        foreignKey: 'followedId',
        as: 'followers'
      });

      // Usuarios a los que sigue este usuario
      User.hasMany(models.Follower, {
        foreignKey: 'followerId',
        as: 'following'
      });

      // Relación con Post: Un usuario tiene muchos posts
      User.hasMany(models.Post, {
        foreignKey: 'userId',
        as: 'posts'
      });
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