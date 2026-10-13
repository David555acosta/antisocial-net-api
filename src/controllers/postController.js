const { Post, Tag } = require('../db/models')

const getAllPost = async (req, res) => {
    try {
        const posts = await Post.findAll({
            order: [["created_at", req.validatedQuery.order]],
            include: [{
                model: Tag,
                as: "tags",
                attributes: ["description"],
                through: { attributes: [] }
            }]
        });

        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getPostById = async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id, {
            include: [{
                model: Tag,
                as: "tags",
                attributes: ["description"],
                through: { attributes: [] }
            }]
        });

        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const addPost = async (req, res) => {
    try {
        const post = req.body;
        const postCreado = await Post.create(post);

        res.status(201).json(postCreado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deletePostById = async (req, res) => {
    try {
        const postDeleted = await Post.findByPk(req.params.id);
        await postDeleted.destroy();

        res.status(201).json(postDeleted);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updatePostById = async (req, res) => {
    try {
        const id = req.params.id;
        const act = req.body;
        const post = await Post.findByPk(id);

        await post.update(act);

        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};





module.exports = { getAllPost, getPostById, addPost, deletePostById, updatePostById }