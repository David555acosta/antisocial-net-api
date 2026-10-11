const { Comment } = require('../db/models');
const getComments = async (req, res) => res.json(await Comment.findAll());
const getCommentById = async (req, res) => res.json(await Comment.findByPk(req.params.id));
const addComment = async (req, res) => {
    const { content, idUser, idPost } = req.body;
    res.status(201).json(await Comment.create({ content, idUser, idPost: req.params.id ? Number(req.params.id) : idPost }));
};
const updateComment = async (req, res) => {
    const comment = await Comment.findByPk(req.params.id);
    await comment.update({ content: req.body.content });
    res.json(comment);
};
const deleteComment = async (req, res) => {
    const comment = await Comment.findByPk(req.params.id);
    await comment.destroy();
    res.status(204).send();
};
const getPostComments = async (req, res) => {
    const comments = await Comment.findAll({ where: { idPost: req.params.id }, order: [['created_at', 'ASC'], ['id', 'ASC']] });
    res.json(comments.filter(comment => comment.isVisible));
};
module.exports = { getComments, getCommentById, addComment, updateComment, deleteComment, getPostComments };
