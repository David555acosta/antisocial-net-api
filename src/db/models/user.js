// Modelo de usuario

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // En caso de necesitar alguna asociación con otros modelos, definir acá.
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