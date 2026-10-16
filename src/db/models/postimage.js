'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PostImage extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      PostImage.belongsTo(models.Post, {
        foreignKey: 'idPost'
      });
    }
  }
  PostImage.init({
    urlimage: DataTypes.STRING,
    idPost: {
      type: DataTypes.INTEGER,
      allowNull: true, // Ponlo en false si una imagen obligatoriamente debe pertenecer a un post
      references: {
        model: 'Posts', // Nombre de la tabla en la base de datos
        key: 'id'
      }
    }
  }, {
    sequelize,
    modelName: 'PostImage',
    timestamps: false,
  });
  return PostImage;
};