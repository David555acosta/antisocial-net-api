'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class TagPost extends Model {}
    TagPost.init({
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        idPost: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Posts', key: 'id' }, onDelete: 'CASCADE' },
        idTag: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Tags', key: 'id' }, onDelete: 'CASCADE' }
    }, {
        sequelize, modelName: 'TagPost', tableName: 'TagPost', timestamps: false,
        indexes: [{ unique: true, fields: ['idPost', 'idTag'] }]
    });
    return TagPost;
};
