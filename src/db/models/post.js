'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Post extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Post.belongsToMany(models.Tag, {
        through: 'TagPost', timestamps: false, as: 'tags',
        foreignKey: 'idPost', otherKey: 'idTag'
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
    antiquity: {
      type: new DataTypes.VIRTUAL(DataTypes.NUMBER,["created_at"]),
      get: function() {
        return Math.floor(
          (new Date() - new Date(this.get("created_at"))) 
          / (1000 * 60 * 60 * 24 * 365.25))
      }
    }
  }, {
    sequelize,
    modelName: 'Post',
    timestamps: false
  });
  return Post;
};