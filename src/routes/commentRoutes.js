const { Router } = require('express');
const { Comment, Post, User } = require('../db/models');
const controller = require('../controllers/commentController');
const { validatorExist, validadorId, validatorSchema, validatorExistInBody } = require('../middlewares/generalValidators/validators');
const { schemaComment, schemaCommentUpdate } = require('../schemas/comment.schema');
const router = Router();

/**
 * @swagger
 * /redSocial/comment:
 *   get:
 *     summary: Obtener todos los comentarios
 *     tags: [Comments Base]
 *     responses:
 *       200:
 *         description: Lista de comentarios obtenida exitosamente.
 */
router.get('/', controller.getComments);

/**
 * @swagger
 * /redSocial/comment:
 *   post:
 *     summary: Crear un nuevo comentario
 *     tags: [Comments Base]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *               - idUser
 *               - idPost
 *             properties:
 *               content:
 *                 type: string
 *                 example: "Excelente artículo"
 *               idUser:
 *                 type: integer
 *                 example: 1
 *               idPost:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Comentario creado exitosamente.
 *       400:
 *         description: Datos inválidos o usuario/post no existen.
 */
router.post('/', validatorSchema(schemaComment), validatorExistInBody(User, 'idUser'), validatorExistInBody(Post, 'idPost'), controller.addComment);

/**
 * @swagger
 * /redSocial/comment/{id}:
 *   get:
 *     summary: Obtener un comentario por ID
 *     tags: [Comments Base]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del comentario
 *     responses:
 *       200:
 *         description: Comentario encontrado.
 *       404:
 *         description: Comentario no encontrado.
 */
router.get('/:id', validadorId, validatorExist(Comment), controller.getCommentById);

/**
 * @swagger
 * /redSocial/comment/{id}:
 *   put:
 *     summary: Actualizar un comentario por ID
 *     tags: [Comments Base]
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
 *               content:
 *                 type: string
 *                 example: "Contenido actualizado del comentario"
 *     responses:
 *       200:
 *         description: Comentario actualizado exitosamente.
 *       404:
 *         description: Comentario no encontrado.
 */
router.put('/:id', validadorId, validatorExist(Comment), validatorSchema(schemaCommentUpdate), controller.updateComment);

/**
 * @swagger
 * /redSocial/comment/{id}:
 *   delete:
 *     summary: Eliminar un comentario por ID
 *     tags: [Comments Base]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Comentario eliminado correctamente.
 *       404:
 *         description: Comentario no encontrado.
 */
router.delete('/:id', validadorId, validatorExist(Comment), controller.deleteComment);

module.exports = router;
