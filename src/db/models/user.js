// Modelo de usuario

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
    }
  }
  User.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nickName: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    }
  }, {
    sequelize,
    modelName: 'User'
});
  return User;
};