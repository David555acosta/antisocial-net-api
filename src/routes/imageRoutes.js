const { Router } = require('express');
const router = Router();

const { PostImage } = require("../db/models");
const { getAllImage, getImageId, uploadImage, deleteImageId, updateImageId } = require("../controllers/imageController");

const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators");

const upload = require("../middlewares/upload");
const { validatorImageFile } = require("../middlewares/uploadValidator");
const { schemaImage } = require("../schemas/imageSchema");

/**
 * @swagger
 * /redSocial/image:
 *   get:
 *     summary: Obtener todas las imágenes
 *     tags: [Images]
 *     responses:
 *       200:
 *         description: Lista de imágenes obtenida exitosamente.
 */
router.get('/', getAllImage);

/**
 * @swagger
 * /redSocial/image/{id}:
 *   get:
 *     summary: Obtener una imagen por ID
 *     tags: [Images]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la imagen
 *     responses:
 *       200:
 *         description: Imagen encontrada exitosamente.
 *       404:
 *         description: Imagen no encontrada.
 */
router.get('/:id', validadorId, validatorExist(PostImage), getImageId);

/**
 * @swagger
 * /redSocial/image:
 *   post:
 *     summary: Subir una nueva imagen
 *     tags: [Images]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Archivo de imagen a subir
 *     responses:
 *       201:
 *         description: Imagen subida exitosamente.
 *       400:
 *         description: Archivo faltante o inválido.
 */
router.post(
    '/',
    upload.single('image'),
    validatorImageFile,
    validatorSchema(schemaImage),
    uploadImage
);

/**
 * @swagger
 * /redSocial/image/{id}:
 *   put:
 *     summary: Actualizar los datos de una imagen por ID
 *     tags: [Images]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               // Ajusta según los campos que valide tu schemaImage
     responses:
 *       200:
 *         description: Imagen actualizada exitosamente.
 *       404:
 *         description: Imagen no encontrada.
 */
router.put('/:id', validadorId, validatorExist(PostImage), validatorSchema(schemaImage), updateImageId);

/**
 * @swagger
 * /redSocial/image/{id}:
 *   delete:
 *     summary: Eliminar una imagen por ID
 *     tags: [Images]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Imagen eliminada exitosamente.
 *       404:
 *         description: Imagen no encontrada.
 */
router.delete('/:id', validadorId, validatorExist(PostImage), deleteImageId);

module.exports = router;