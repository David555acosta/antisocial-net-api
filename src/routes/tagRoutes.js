const { Router } = require('express');
const router = Router();
const { Tag } = require('../db/models');
const { controllerTag } = require('../controllers');
const { validatorExist, validadorId, validatorSchema } = require('../middlewares/generalValidators/validators');
const { validatorTagNameUnique } = require('../middlewares/tagValidator');
const { schemaTag } = require('../schemas/tag.schema');

/**
 * @swagger
 * /redSocial/tag:
 *   get:
 *     summary: Obtener todos los tags
 *     tags: [Tags]
 *     responses:
 *       200:
 *         description: Lista de tags obtenida exitosamente.
 */
router.get('/', controllerTag.getTags);

/**
 * @swagger
 * /redSocial/tag:
 *   post:
 *     summary: Crear un nuevo tag
 *     tags: [Tags]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - description
 *             properties:
 *               description:
 *                 type: string
 *                 example: "tecnologia"
 *     responses:
 *       201:
 *         description: Tag creado exitosamente.
 *       400:
 *         description: Datos inválidos o el tag ya existe.
 */
router.post('/', validatorSchema(schemaTag), validatorTagNameUnique, controllerTag.addTag);

/**
 * @swagger
 * /redSocial/tag/{id}:
 *   get:
 *     summary: Obtener un tag por ID
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del tag
 *     responses:
 *       200:
 *         description: Tag encontrado.
 *       404:
 *         description: Tag no encontrado.
 */
router.get('/:id', validadorId, validatorExist(Tag), controllerTag.getTagById);

/**
 * @swagger
 * /redSocial/tag/{id}:
 *   put:
 *     summary: Actualizar un tag por ID
 *     tags: [Tags]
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
 *             required:
 *               - description
 *             properties:
 *               description:
 *                 type: string
 *                 example: "programacion-actualizada"
 *     responses:
 *       200:
 *         description: Tag actualizado exitosamente.
 *       404:
 *         description: Tag no encontrado.
 */
router.put('/:id', validadorId, validatorExist(Tag), validatorSchema(schemaTag), validatorTagNameUnique, controllerTag.updateTag);

/**
 * @swagger
 * /redSocial/tag/{id}:
 *   delete:
 *     summary: Eliminar un tag por ID
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tag eliminado correctamente.
 *       404:
 *         description: Tag no encontrado.
 */
router.delete('/:id', validadorId, validatorExist(Tag), controllerTag.deleteTag);

/**
 * @swagger
 * /redSocial/tag/{id}/posts:
 *   get:
 *     summary: Obtener un tag junto con todas sus publicaciones asociadas
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del tag
 *     responses:
 *       200:
 *         description: Tag con sus posts obtenido exitosamente.
 *       404:
 *         description: Tag no encontrado.
 */
router.get('/:id/posts', validadorId, validatorExist(Tag), controllerTag.getTagWithPosts);

module.exports = router;