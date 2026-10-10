const { Post } = require('../db/models')

const getAllPost = async (req, res) => {
    const posts = await Post.findAll({})
    res.status(200).json(posts)
}

const getPostById = async (req, res) => {
    const post = await Post.findByPk(req.params.id)
    res.status(200).json(post)
}

const addPost = async (req, res) => {
    const post = req.body
    const postCreado = await Post.create(post)

    res.status(201).json(postCreado)

}

const deletePostById = async (req, res) => {
    const postDeleted = await Post.findByPk(req.params.id);
    await postDeleted.destroy();
    res.status(201).json(postDeleted)
}


const updatePostById = async (req, res) => {
    const idPost = req.params.id;
    const datesUpdate = req.body;
    const post = await Post.findByPk(idPost)

    await Post.update(datesUpdate);
    response.status(200).json(post);

}




/*
const getPostByIdWithUser = async(req, res)=> {
    const post = await Post.findOne({
        where: {id:req.params.id},
        include: [
            {
                model: xxx,
                as: 'actores',
                through: {attributes: []}
            }
        ]
    })
    res.status(200).json(post)
}
*/



module.exports = { getAllPost, getPostById, addPost, deletePostById, updatePostById }