const { Router } = require('express');
const router = Router();

const { PostImage } = require("../db/models");
const { getAllImage, getImageId, uploadImage, deleteImageId, updateImageId } = require("../controllers/imageController");

const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators");

const upload = require("../middlewares/upload");
// Importas directamente desde uploadValidator
const { validatorImageFile } = require("../middlewares/uploadValidator");
const { schemaImage } = require("../schemas/imageSchema");

router.get('/', getAllImage);
router.get('/:id', validadorId, validatorExist(PostImage), getImageId);

router.post(
    '/',
    upload.single('image'),
    validatorImageFile,
    validatorSchema(schemaImage),
    uploadImage
);

router.put('/:id', validadorId, validatorExist(PostImage), validatorSchema(schemaImage), updateImageId);
router.delete('/:id', validadorId, validatorExist(PostImage), deleteImageId);

module.exports = router;