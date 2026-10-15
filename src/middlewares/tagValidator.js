const { Tag, Post } = require('../db/models');
const { Op } = require('sequelize');

const validatorTagNameUnique = async (req, res, next) => {
    const where = { description: req.body.description };
    if (req.params.id) where.id = { [Op.ne]: req.params.id };
    if (await Tag.findOne({ where })) return res.status(409).json({ message: 'Ya existe un tag con esa descripción' });
    next();
};
const validatorPostHasNoTag = async (req, res, next) => {
    const post = await Post.findByPk(req.params.id);
    if (await post.hasTag(req.body.idTag)) return res.status(409).json({ message: 'El post ya tiene ese tag' });
    next();
};
const validatorPostHasTag = async (req, res, next) => {
    const post = await Post.findByPk(req.params.id);
    if (!(await post.hasTag(Number(req.params.idTag)))) return res.status(404).json({ message: 'Ese post no tiene ese tag' });
    next();
};
const validatorTagBody = async (req, res, next) => {
    if (!await Tag.findByPk(req.body.idTag)) {
        return res.status(404).json({ message: 'El tag no existe' });
    }
    next();
};

const validatorTagParam = async (req, res, next) => {
    const idTag = Number(req.params.idTag);
    if (!/^\d+$/.test(req.params.idTag) || !Number.isSafeInteger(idTag) || idTag <= 0) {
        return res.status(400).json({ message: 'idTag debe ser un entero positivo' });
    }
    if (!await Tag.findByPk(idTag)) {
        return res.status(404).json({ message: 'El tag no existe' });
    }
    next();
};

module.exports = { validatorTagNameUnique, validatorPostHasNoTag, validatorPostHasTag, validatorTagBody, validatorTagParam };
