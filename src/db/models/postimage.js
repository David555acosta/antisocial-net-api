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
      // En caso de necesitar alguna asociación con otros modelos, definir acá.
    }
  }
  PostImage.init({
    urlimage: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'PostImage',
    timestamps: false,
  });
  return PostImage;
};