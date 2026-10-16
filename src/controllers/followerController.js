const { User, Follower } = require('../db/models');

// Obtener todos los registros de seguimiento
const getAllFollowers = async (req, res) => {
    const followers = await Follower.findAll({});
    res.status(200).json(followers);
};

// Seguir a un usuario
const addFollower = async (req, res) => {
    const { followerId, followedId } = req.body;

    if (followerId === followedId) {
        return res.status(400).json({
            message: 'Un usuario no puede seguirse a sí mismo'
        });
    }

    const follower = await User.findByPk(followerId);
    const followed = await User.findByPk(followedId);

    if (!follower || !followed) {
        return res.status(404).json({
            message: 'Uno o ambos usuarios no existen'
        });
    }

    const existingFollower = await Follower.findOne({
        where: { followerId, followedId }
    });

    if (existingFollower) {
        return res.status(409).json({
            message: 'El seguimiento ya existe'
        });
    }

    const followerCreado = await Follower.create({
        followerId,
        followedId
    });

    res.status(201).json(followerCreado);
};

// Dejar de seguir a un usuario
const deleteFollower = async (req, res) => {
    const { followerId, followedId } = req.params;

    const follower = await Follower.findOne({
        where: { followerId, followedId }
    });

    if (!follower) {
        return res.status(404).json({
            message: 'El seguimiento no existe'
        });
    }

    await follower.destroy();

    res.status(200).json(follower);
};

// Obtener los seguidores de un usuario
const getFollowersByUserId = async (req, res) => {
    const followers = await Follower.findAll({
        where: { followedId: req.params.id },
        include: [{
            model: User,
            as: 'followerUser',
            attributes: ['id', 'nickName']
        }]
    });

    res.status(200).json(followers);
};

// Obtener los usuarios que sigue un usuario
const getFollowingByUserId = async (req, res) => {
    const following = await Follower.findAll({
        where: { followerId: req.params.id },
        include: [{
            model: User,
            as: 'followedUser',
            attributes: ['id', 'nickName']
        }]
    });

    res.status(200).json(following);
};

module.exports = {
    getAllFollowers,
    addFollower,
    deleteFollower,
    getFollowersByUserId,
    getFollowingByUserId
};