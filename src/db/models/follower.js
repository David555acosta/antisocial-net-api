const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Follower extends Model {
    static associate(models) {
      Follower.belongsTo(models.User, {
        foreignKey: 'followerId',
        as: 'followerUser',
        onDelete: 'CASCADE'
      });

      Follower.belongsTo(models.User, {
        foreignKey: 'followedId',
        as: 'followedUser',
        onDelete: 'CASCADE'
      });
    }
  }

  Follower.init({

    followerId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    followedId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Follower',
    indexes: [
      {
        unique: true,
        fields: ['followerId', 'followedId']
      }
    ]
  });

  return Follower;
};