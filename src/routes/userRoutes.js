const { Router } = require('express');
const router = Router();

const { User, Post } = require("../db/models");
const { controllerUser } = require("../controllers");
const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators");
const { validatorPostHasUser, validadorIdPost, validatorCommentOwner } = require("../middlewares/userValidator");
const { schemaUser, schemaComment } = require("../schemas/userSchema");
const { schemaPost } = require("../schemas/postSchema");
const { validatorUnique } = require("../middlewares/userValidator");
/**
 * @swagger
 * /redSocial/users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida exitosamente.
 */
router.get('/', controllerUser.getUsers);

/**
 * @swagger
 * /redSocial/users/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Usuario encontrado.
 *       404:
 *         description: Usuario no encontrado.
 */
router.get('/:id', validadorId, validatorExist(User), controllerUser.getUserById);

/**
 * @swagger
 * /redSocial/users:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nickName
 *             properties:
 *               nickName:
 *                 type: string
 *                 example: "coder123"
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente.
 *       400:
 *         description: Datos inválidos.
 */
router.post('/', validatorSchema(schemaUser), validatorUnique(User, 'nickName'), controllerUser.createUser);

/**
 * @swagger
 * /redSocial/users/{id}:
 *   put:
 *     summary: Actualizar un usuario por ID
 *     tags: [Users]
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
 *               nickName:
 *                 type: string
 *                 example: "coder_updated"
 *     responses:
 *       200:
 *         description: Usuario actualizado.
 *       404:
 *         description: Usuario no encontrado.
 */
router.put('/:id', validadorId, validatorExist(User), validatorSchema(schemaUser),validatorUnique(User, 'nickName'), controllerUser.updateUserById);

/**
 * @swagger
 * /redSocial/users/{id}:
 *   delete:
 *     summary: Eliminar un usuario por ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario eliminado correctamente.
 *       404:
 *         description: Usuario no encontrado.
 */
router.delete('/:id', validadorId, validatorExist(User), controllerUser.deleteUserById);


// --- ENDPOINTS DE POSTS DESDE USUARIO ---

/**
 * @swagger
 * /redSocial/users/{id}/posts:
 *   post:
 *     summary: Crear un post para un usuario específico
 *     tags: [User Posts]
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
 *               descripcion:
 *                 type: string
 *                 example: "Mi nueva publicación"
 *               created_at:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Post creado exitosamente.
 */
router.post(
  '/:id/posts',
  validadorId,
  validatorExist(User),
  validatorSchema(schemaPost),
  controllerUser.createPostByUser
);

/**
 * @swagger
 * /redSocial/users/{id}/postsUser:
 *   get:
 *     summary: Obtener todas las publicaciones de un usuario
 *     tags: [User Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de posts del usuario.
 */
router.get(
  '/:id/postsUser',
  validadorId,
  validatorExist(User),
  controllerUser.getUserPosts
);

/**
 * @swagger
 * /redSocial/users/{id}/posts/{idPost}:
 *   put:
 *     summary: Actualizar un post de un usuario
 *     tags: [User Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: idPost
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
 *               descripcion:
 *                 type: string
 *     responses:
 *       200:
 *         description: Post actualizado.
 */
router.put(
  '/:id/posts/:idPost',
  validadorId,
  validadorIdPost,
  validatorExist(User),
  validatorSchema(schemaPost),
  validatorPostHasUser,
  controllerUser.updatePostByUser
);

/**
 * @swagger
 * /redSocial/users/{id}/posts/{idPost}:
 *   delete:
 *     summary: Eliminar un post de un usuario
 *     tags: [User Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: idPost
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Post eliminado.
 */
router.delete(
  '/:id/posts/:idPost',
  validadorId,
  validadorIdPost,
  validatorExist(User),
  validatorPostHasUser,
  controllerUser.deletePostByUser
);


// --- ENDPOINTS DE COMENTARIOS DESDE USUARIO ---

/**
 * @swagger
 * /redSocial/users/{id}/posts/{idPost}/comments:
 *   post:
 *     summary: Crear un comentario en una publicación desde un usuario
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario emisor
 *       - in: path
 *         name: idPost
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la publicación
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: "Este es un comentario en el post"
 *     responses:
 *       201:
 *         description: Comentario creado correctamente.
 *       404:
 *         description: Usuario o Post no encontrado.
 */
router.post(
  '/:id/posts/:idPost/comments',
  validadorId,
  validadorIdPost,
  validatorExist(User),
  validatorExist(Post, 'idPost'),
  validatorSchema(schemaComment),
  controllerUser.addCommentByUserAndPost
);

/**
 * @swagger
 * /redSocial/users/{id}/comments/{idComment}:
 *   put:
 *     summary: Actualizar un comentario propio
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: idComment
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
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: "Contenido actualizado del comentario"
 *     responses:
 *       200:
 *         description: Comentario actualizado.
 *       403:
 *         description: No tienes permisos sobre este comentario.
 *       404:
 *         description: Comentario no encontrado.
 */
router.put(
  '/:id/comments/:idComment',
  validadorId,
  validatorExist(User),
  validatorCommentOwner,
  validatorSchema(schemaComment),
  controllerUser.updateCommentByUser
);

/**
 * @swagger
 * /redSocial/users/{id}/comments/{idComment}:
 *   delete:
 *     summary: Eliminar un comentario propio
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: idComment
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Comentario eliminado.
 *       403:
 *         description: No tienes permisos sobre este comentario.
 *       404:
 *         description: Comentario no encontrado.
 */
router.delete(
  '/:id/comments/:idComment',
  validadorId,
  validatorExist(User),
  validatorCommentOwner,
  controllerUser.deleteCommentByUser
);

module.exports = router;
