const { Router } = require("express");
const router = Router();

const { Post, Tag } = require("../db/models")
const { controllerPost } = require("../controllers")
const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators")
const { schemaPost } = require("../schemas/postSchema")


router.get('/', controllerPost.getAllPost)
router.get('/:id', validadorId, validatorExist(Post) , controllerPost.getPostById)
router.post('/', validatorSchema(schemaPost), controllerPost.addPost)
router.put('/:id', validadorId, validatorExist(Post), validatorSchema(schemaPost), controllerPost.updatePostById)
router.delete('/:id', validadorId, validatorExist(Post), controllerPost.deletePostById)
const postTag = require('../controllers/postTagController');
const { schemaPostTag } = require('../schemas/tag.schema');
const { validatorPostHasNoTag, validatorPostHasTag, validatorTagBody, validatorTagParam } = require('../middlewares/tagValidator');

router.get('/:id/tags', validadorId, validatorExist(Post), postTag.getPostTags);
router.post('/:id/tags', validadorId, validatorExist(Post), validatorSchema(schemaPostTag), validatorTagBody, validatorPostHasNoTag, postTag.addPostTag);
router.delete('/:id/tags/:idTag', validadorId, validatorExist(Post), validatorTagParam, validatorPostHasTag, postTag.removePostTag);

router.put(
  "/:id/tags/:idTag",
  validadorId,
  validatorExist(Post),
  validatorTagParam,           // Valida que el idTag de la URL sea un número válido y exista
  validatorPostHasTag,         // Valida que el post realmente tenga ese tag viejo
  validatorSchema(schemaTag),  // Valida que en el body llegue una description válida (ej: { description: "friends" })
  controllerPost.updatePostTagById,
);

module.exports = router;
