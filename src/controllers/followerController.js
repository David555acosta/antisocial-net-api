const { User, Follower } = require('../db/models');

// Obtener todos los registros de seguimiento
const getAllFollowers = async (req, res) => {
    try {
        const followers = await Follower.findAll({});
        res.status(200).json(followers);
    } catch(error) {
        res.status(500).json({error: error.message})
    }
};

// Seguir a un usuario
const addFollower = async (req, res) => {
    try {
        const { followerId, followedId } = req.body;
        const followerCreado = await Follower.create({ followerId, followedId });
        res.status(201).json(followerCreado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Dejar de seguir a un usuario
const deleteFollower = async (req, res) => {
    try {
        const { followerId, followedId } = req.params;
        const follower = await Follower.findOne({ where: { followerId, followedId } });
        await follower.destroy();
        res.status(200).json(follower);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener los seguidores de un usuario
const getFollowersByUserId = async (req, res) => {
    try {
        const followers = await Follower.findAll({
            where: { followedId: req.params.id },
            include: [{
                model: User,
                as: 'followerUser',
                attributes: ['id', 'nickName']
            }]
        });
        res.status(200).json(followers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener los usuarios que sigue un usuario
const getFollowingByUserId = async (req, res) => {
    try {
        const following = await Follower.findAll({
            where: { followerId: req.params.id },
            include: [{
                model: User,
                as: 'followedUser',
                attributes: ['id', 'nickName']
            }]
        });
        res.status(200).json(following);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllFollowers,
    addFollower,
    deleteFollower,
    getFollowersByUserId,
    getFollowingByUserId
};