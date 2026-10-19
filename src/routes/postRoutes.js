const { Router } = require("express");
const router = Router();

const { Post, Tag, PostImage, User} = require("../db/models");

const { controllerPost } = require("../controllers");
const postTag = require("../controllers/postTagController");
const commentController = require("../controllers/commentController");

const {
  validatorExist,
  validadorId,
  validatorSchema,
  validatorExistInBody,
} = require("../middlewares/generalValidators/validators");

const { validatorQuery } = require("../middlewares/postValidator");

const {
  validatorPostHasNoTag,
  validatorPostHasTag,
  validatorTagBody,
  validatorTagParam,
} = require("../middlewares/tagValidator");

const { schemaPost, schemaQueryOrder } = require("../schemas/postSchema");
const { schemaPostTag, schemaTag } = require("../schemas/tag.schema");
const { schemaPostComment } = require("../schemas/comment.schema");

// ----------------------------------------------------------------------------
// Rutas de Post
// ----------------------------------------------------------------------------

/**
 * @swagger
 * /redSocial/post:
 *   get:
 *     summary: Obtener todas las publicaciones
 *     tags: [Posts]
 *     parameters:
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *         description: Ordenar publicaciones (ej. ASC o DESC)
 *     responses:
 *       200:
 *         description: Lista de posts obtenida exitosamente.
 */
router.get("/", validatorQuery(schemaQueryOrder), controllerPost.getAllPost);

/**
 * @swagger
 * /redSocial/post/{id}:
 *   get:
 *     summary: Obtener una publicación por ID
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del post
 *     responses:
 *       200:
 *         description: Post encontrado exitosamente.
 *       404:
 *         description: Post no encontrado.
 */
router.get(
  "/:id",
  validadorId,
  validatorExist(Post),
  controllerPost.getPostById
);

/**
 * @swagger
 * /redSocial/post:
 *   post:
 *     summary: Crear una nueva publicación
 *     tags: [Posts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               descripcion:
 *                 type: string
 *                 example: "Mi primera publicación"
 *               created_at:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Post creado exitosamente.
 */
router.post("/", validatorSchema(schemaPost), controllerPost.addPost);

/**
 * @swagger
 * /redSocial/post/{id}:
 *   put:
 *     summary: Actualizar una publicación por ID
 *     tags: [Posts]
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
 *                 example: "Descripción actualizada"
 *     responses:
 *       200:
 *         description: Post actualizado exitosamente.
 *       404:
 *         description: Post no encontrado.
 */
router.put(
  "/:id",
  validadorId,
  validatorExist(Post),
  validatorSchema(schemaPost),
  controllerPost.updatePostById
);

/**
 * @swagger
 * /redSocial/post/{id}:
 *   delete:
 *     summary: Eliminar una publicación por ID
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Post eliminado exitosamente.
 *       404:
 *         description: Post no encontrado.
 */
router.delete(
  "/:id",
  validadorId,
  validatorExist(Post),
  controllerPost.deletePostById
);

// IMAGENES

/**
 * @swagger
 * /redSocial/post/{id}/image/{idImage}:
 *   post:
 *     summary: Asociar o agregar una imagen a una publicación
 *     tags: [Post Images]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del post
 *       - in: path
 *         name: idImage
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la imagen
 *     responses:
 *       201:
 *         description: Imagen asociada correctamente a la publicación.
 *       404:
 *         description: Post o imagen no encontrados.
 */
router.post(
  "/:id/image/:idImage",
  validadorId,
  validatorExist(Post),
  validatorExist(PostImage),
  controllerPost.addImageFromPost
);

// ----------------------------------------------------------------------------
// Rutas de Tags sobre Post
// ----------------------------------------------------------------------------

/**
 * @swagger
 * /redSocial/post/{id}/tags:
 *   get:
 *     summary: Obtener todos los tags de una publicación
 *     tags: [Post Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de tags del post obtenida exitosamente.
 */
router.get("/:id/tags", validadorId, validatorExist(Post), postTag.getPostTags);

/**
 * @swagger
 * /redSocial/post/{id}/tags:
 *   post:
 *     summary: Agregar un tag a una publicación
 *     tags: [Post Tags]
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
 *               description:
 *                 type: string
 *                 example: "node"
 *     responses:
 *       201:
 *         description: Tag agregado al post exitosamente.
 */
router.post(
  "/:id/tags",
  validadorId,
  validatorExist(Post),
  validatorSchema(schemaPostTag),
  validatorTagBody,
  validatorPostHasNoTag,
  postTag.addPostTag
);

/**
 * @swagger
 * /redSocial/post/{id}/tags/{idTag}:
 *   delete:
 *     summary: Remover un tag de una publicación
 *     tags: [Post Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: idTag
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tag removido exitosamente.
 */
router.delete(
  "/:id/tags/:idTag",
  validadorId,
  validatorExist(Post),
  validatorTagParam,
  validatorPostHasTag,
  postTag.removePostTag
);

/**
 * @swagger
 * /redSocial/post/{id}/tags/{idTag}:
 *   put:
 *     summary: Actualizar un tag asociado a una publicación
 *     tags: [Post Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: idTag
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
 *               description:
 *                 type: string
 *                 example: "javascript"
 *     responses:
 *       200:
 *         description: Tag actualizado exitosamente.
 */
router.put(
  "/:id/tags/:idTag",
  validadorId,
  validatorExist(Post),
  validatorTagParam,
  validatorPostHasTag,
  validatorSchema(schemaTag),
  controllerPost.updatePostTagById
);

// ----------------------------------------------------------------------------
// Rutas de Comentarios sobre Post
// ----------------------------------------------------------------------------

/**
 * @swagger
 * /redSocial/post/{id}/comments:
 *   get:
 *     summary: Obtener los comentarios de una publicación
 *     tags: [Post Comments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de comentarios obtenida exitosamente.
 */
router.get(
  "/:id/comments",
  validadorId,
  validatorExist(Post),
  commentController.getPostComments
);

/**
 * @swagger
 * /redSocial/post/{id}/comments:
 *   post:
 *     summary: Crear un comentario en una publicación
 *     tags: [Post Comments]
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
 *               - content
 *               - idUser
 *             properties:
 *               content:
 *                 type: string
 *                 example: "Muy buen post!"
 *               idUser:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Comentario creado exitosamente.
 */
router.post(
  "/:id/comments",
  validadorId,
  validatorExist(Post),
  validatorSchema(schemaPostComment),
  validatorExistInBody(User, "idUser"),
  commentController.addComment
);

module.exports = router;
