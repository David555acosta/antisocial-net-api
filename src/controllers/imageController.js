const { PostImage } = require('../db/models');
const fs = require('fs');
const path = require('path');

const getAllImage = async (req, res) => {
    try {
        const images = await PostImage.findAll({});
        res.status(200).json(images);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getImageId = async (req, res) => {
    try {
        const image = await PostImage.findByPk(req.params.id);
        res.status(200).json(image);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const uploadImage = async (req, res) => {
    try {
        const fileUrl = `/uploads/${req.file.filename}`;
        const idPost = req.body.idPost || null;

        const imageSubida = await PostImage.create({
            urlimage: fileUrl,
            idPost: idPost
        });

        res.status(201).json(imageSubida);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteImageId = async (req, res) => {
    try {
        const imageDelete = await PostImage.findByPk(req.params.id);

        if (imageDelete) {
            if (imageDelete.urlimage) {
                const filePath = path.join(__dirname, '..', imageDelete.urlimage);
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }
            await imageDelete.destroy();
        }

        res.status(200).json(imageDelete);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateImageId = async (req, res) => {
    try {
        const id = req.params.id;
        const imageUpdate = req.body;
        const post = await PostImage.findByPk(id);
        await post.update(imageUpdate);
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getAllImage, getImageId, uploadImage, deleteImageId, updateImageId };