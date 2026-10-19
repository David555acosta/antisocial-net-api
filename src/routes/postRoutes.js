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
router.get("/", validatorQuery(schemaQueryOrder), controllerPost.getAllPost);
router.get(
  "/:id",
  validadorId,
  validatorExist(Post),
  controllerPost.getPostById
);
router.post("/", validatorSchema(schemaPost), controllerPost.addPost);
router.put(
  "/:id",
  validadorId,
  validatorExist(Post),
  validatorSchema(schemaPost),
  controllerPost.updatePostById
);
router.delete(
  "/:id",
  validadorId,
  validatorExist(Post),
  controllerPost.deletePostById
);
// IMAGENES
router.post(
    "/:id/image/:idImage",
    validadorId,
    validatorExist(Post),
    validatorExist(PostImage),
    controllerPost.addImageFromPost,

)
// ----------------------------------------------------------------------------
// Rutas de Tags sobre Post
// ----------------------------------------------------------------------------
router.get("/:id/tags", validadorId, validatorExist(Post), postTag.getPostTags);
router.post(
  "/:id/tags",
  validadorId,
  validatorExist(Post),
  validatorSchema(schemaPostTag),
  validatorTagBody,
  validatorPostHasNoTag,
  postTag.addPostTag
);
router.delete(
  "/:id/tags/:idTag",
  validadorId,
  validatorExist(Post),
  validatorTagParam,
  validatorPostHasTag,
  postTag.removePostTag
);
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
router.get(
  "/:id/comments",
  validadorId,
  validatorExist(Post),
  commentController.getPostComments
);
router.post(
  "/:id/comments",
  validadorId,
  validatorExist(Post),
  validatorSchema(schemaPostComment),
  validatorExistInBody(User, "idUser"),
  commentController.addComment
);


///Obtener todos los comentarios de un post
router.get(
  "/:id/comments",
  validadorId,
  validatorExist(Post),
  commentController.getPostComments
);



module.exports = router;
