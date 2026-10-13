const { Tag, Post } = require('../db/models');

const getTags = async (req, res) => {
    res.status(200).json(await Tag.findAll());
};

const getTagById = async (req, res) => {
    res.status(200).json(await Tag.findByPk(req.params.id));
};



const addTag = async (req, res) => {
    res.status(201).json(await Tag.create(req.body));
};

const updateTag = async (req, res) => {
    await Tag.update(req.body, { where: { id: req.params.id } });
    res.status(200).json(await Tag.findByPk(req.params.id));
};

const deleteTag = async (req, res) => {
    await Tag.destroy({ where: { id: req.params.id } });
    res.status(204).send();
};

const getTagWithPosts = async (req, res) => {
    const tag = await Tag.findByPk(req.params.id, {
        include: [{ model: Post, as: 'posts', through: { attributes: [] } }]
    });
    res.status(200).json(tag);
};

module.exports = { getTags, getTagById, addTag, updateTag, deleteTag, getTagWithPosts };