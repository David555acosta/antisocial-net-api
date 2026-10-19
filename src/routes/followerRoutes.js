const { Router } = require('express');
const router = Router();

const { User } = require("../db/models");
const { controllerFollower } = require("../controllers");
const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators");
const { schemaFollower } = require("../schemas/followerSchema");
const { validatorFollowUsersExist, validatorFollowNotExists, validatorFollowParams, validatorFollowExists } 
= require("../middlewares/followerValidator");

/**
 * @swagger
 * /redSocial/followers:
 *   get:
 *     summary: Obtener todos los seguidores (relaciones de seguimiento)
 *     tags: [Followers]
 *     responses:
 *       200:
 *         description: Lista de relaciones de seguidores obtenida exitosamente.
 */
router.get('/', controllerFollower.getAllFollowers);

/**
 * @swagger
 * /redSocial/followers:
 *   post:
 *     summary: Crear una nueva relación de seguimiento (seguir a un usuario)
 *     tags: [Followers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - followerId
 *               - followedId
 *             properties:
 *               followerId:
 *                 type: integer
 *                 example: 1
 *                 description: ID del usuario que comienza a seguir
 *               followedId:
 *                 type: integer
 *                 example: 2
 *                 description: ID del usuario que va a ser seguido
 *     responses:
 *       201:
 *         description: Relación de seguimiento creada exitosamente.
 *       400:
 *         description: Datos inválidos o la relación ya existe.
 */
router.post('/',
    validatorSchema(schemaFollower),
    validatorFollowUsersExist,
    validatorFollowNotExists,
    controllerFollower.addFollower
);

/**
 * @swagger
 * /redSocial/followers/{followerId}/{followedId}:
 *   delete:
 *     summary: Eliminar una relación de seguimiento (dejar de seguir)
 *     tags: [Followers]
 *     parameters:
 *       - in: path
 *         name: followerId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario seguidor
 *       - in: path
 *         name: followedId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario seguido
 *     responses:
 *       200:
 *         description: Relación eliminada correctamente (dejó de seguir).
 *       404:
 *         description: La relación de seguimiento no existe.
 */
router.delete('/:followerId/:followedId',
    validatorFollowParams,
    validatorFollowExists,
    controllerFollower.deleteFollower
);

/**
 * @swagger
 * /redSocial/followers/user/{id}/followers:
 *   get:
 *     summary: Obtener los seguidores de un usuario específico
 *     tags: [Followers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Lista de seguidores obtenida exitosamente.
 *       404:
 *         description: Usuario no encontrado.
 */
router.get('/user/:id/followers', validadorId, validatorExist(User), controllerFollower.getFollowersByUserId);

/**
 * @swagger
 * /redSocial/followers/user/{id}/following:
 *   get:
 *     summary: Obtener los usuarios a los que sigue un usuario específico
 *     tags: [Followers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Lista de seguidos obtenida exitosamente.
 *       404:
 *         description: Usuario no encontrado.
 */
router.get('/user/:id/following', validadorId, validatorExist(User), controllerFollower.getFollowingByUserId);

module.exports = router;