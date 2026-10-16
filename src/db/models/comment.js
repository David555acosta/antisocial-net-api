'use strict';
const { Model } = require('sequelize');
const { commentCutoff } = require('../../config/comments');

module.exports = (sequelize, DataTypes) => {
    class Comment extends Model {
        static associate(models) {
            Comment.belongsTo(models.User, { foreignKey: 'idUser', as: 'user', onDelete: 'CASCADE' });
            Comment.belongsTo(models.Post, { foreignKey: 'idPost', as: 'post', onDelete: 'CASCADE' });
        }
    }
    Comment.init({
        content: { type: DataTypes.TEXT, allowNull: false, validate: { notEmpty: true } },
        idUser: { type: DataTypes.INTEGER, allowNull: false },
        idPost: { type: DataTypes.INTEGER, allowNull: false },
        isVisible: {
            type: DataTypes.VIRTUAL(DataTypes.BOOLEAN, ['created_at']),
            get() {
                const created = this.getDataValue('created_at');
                if (!created) return false;
                const now = new Date();
                const date = new Date(created);
                return date >= commentCutoff(now) && date <= now;
            }
        }
    }, { sequelize, modelName: 'Comment', createdAt: 'created_at', updatedAt: false });
    return Comment;
};
