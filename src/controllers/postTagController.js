const { Post, Tag } = require('../db/models');



const getPostTags = async (req, res) => {
    const post = await Post.findByPk(req.params.id, {
        include: [{ model: Tag, as: 'tags', through: { attributes: [] } }]
    });
    res.status(200).json(post);
};

// funciona perfecto , tambien podriamos crear uno desde una publicacion 
// en el body le pasamos la descripcion , busca por ese nombre , si existe agrega ese
//sino crea uno nuevo con ese nombre y lo agrega a la relacion n a n 
const addPostTag = async (req, res) => {
    const post = await Post.findByPk(req.params.id);
    const tag = await Tag.findByPk(req.body.idTag);
    await post.addTags(tag);
    res.status(201).json({ mensaje: `El tag ${tag.description} fue agregado al post ${post.id}` });
};

const removePostTag = async (req, res) => {
    const post = await Post.findByPk(req.params.id);
    const tag = await Tag.findByPk(req.params.idTag);
    await post.removeTags(tag);
    res.status(204).send();
};



module.exports = { getPostTags, addPostTag, removePostTag };
