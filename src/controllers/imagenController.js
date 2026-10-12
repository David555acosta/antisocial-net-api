const { PostImage } = require('../db/models')

const getAllImage = async (req, res) => {
    const image = await PostImage.findAll({})
    res.status(200).json(image)
}


///
const getImageId = async (req, res) => {
    const image = await PostImage.findByPk(req.params.id)
    res.status(200).json(image)
}

const uploadImage = async (req, res) => {
    const image = req.body
    const imageSubido = await PostImage.create(image)

    res.status(201).json(imageSubido)

}

const deleteImageId = async (req, res) => {
    const imageDelete = await PostImage.findByPk(req.params.id);
    await imageDelete.destroy();
    res.status(201).json(imageDelete)
}


const updateImageId = async (req, res) => {
    const id = req.params.id
    const imageUpdate = req.body
    const post = await PostImage.findByPk(id)
    await post.update(imageUpdate)
    res.status(200).json(post)

}



module.exports = { getAllImage, getImageId, uploadImage, deleteImageId, updateImageId }