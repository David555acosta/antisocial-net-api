'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Tag extends Model {
        static associate(models) {
            Tag.belongsToMany(models.Post, {
                through: 'TagPost', timestamps: false, as: 'posts',
                foreignKey: 'idTag', otherKey: 'idPost'
            });
        }
    }
    Tag.init({
        description: { type: DataTypes.STRING(30), allowNull: false, unique: true, validate: { notEmpty: true } }
    }, { sequelize, modelName: 'Tag', timestamps: false });
    return Tag;
};
