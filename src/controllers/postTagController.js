const { Post, TagPost } = require('../db/models');
const getPostTags = async (req, res) => {
    const post = await Post.findByPk(req.params.id);
    res.json(await post.getTags({ joinTableAttributes: [] }));
};
const addPostTag = async (req, res) => {
    const relation = await TagPost.create({ idPost: Number(req.params.id), idTag: req.body.idTag });
    res.status(201).json(relation);
};
const removePostTag = async (req, res) => {
    await TagPost.destroy({ where: { idPost: req.params.id, idTag: req.params.idTag } });
    res.status(204).send();
};
module.exports = { getPostTags, addPostTag, removePostTag };
