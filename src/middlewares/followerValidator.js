const { User, Follower } = require('../db/models');

// Ambos usuarios deben existir
const validatorFollowUsersExist = async (req, res, next) => {
    try {
        const { followerId, followedId } = req.body;
        const [follower, followed] = await Promise.all([
            User.findByPk(followerId),
            User.findByPk(followedId)
        ]);
        if (!follower || !followed) {
            return res.status(404).json({ message: 'Uno o ambos usuarios no existen' });
        }
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// El seguimiento no debe existir todavía (POST)
const validatorFollowNotExists = async (req, res, next) => {
    try {
        const { followerId, followedId } = req.body;
        if (await Follower.findOne({ where: { followerId, followedId } })) {
            return res.status(409).json({ message: 'El seguimiento ya existe' });
        }
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Los params del DELETE deben ser enteros positivos
const validatorFollowParams = (req, res, next) => {
    const { followerId, followedId } = req.params;
    const esValido = (v) => /^\d+$/.test(v) && Number(v) > 0;
    if (!esValido(followerId) || !esValido(followedId)) {
        return res.status(400).json({
            message: 'followerId y followedId deben ser enteros positivos'
        });
    }
    next();
};

// El seguimiento debe existir (DELETE)
const validatorFollowExists = async (req, res, next) => {
    try {
        const { followerId, followedId } = req.params;
        if (!(await Follower.findOne({ where: { followerId, followedId } }))) {
            return res.status(404).json({ message: 'El seguimiento no existe' });
        }
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    validatorFollowUsersExist,
    validatorFollowNotExists,
    validatorFollowParams,
    validatorFollowExists
};