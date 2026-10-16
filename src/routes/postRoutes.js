const { Router } = require('express')
const router = Router()


const { Post, Tag, User } = require("../db/models")
const { controllerPost } = require("../controllers")
const { validatorExist, validadorId, validatorSchema, validatorExistInBody } = require("../middlewares/generalValidators/validators")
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

const commentController = require('../controllers/commentController');
const { schemaPostComment } = require('../schemas/comment.schema');

router.get('/:id/comments', validadorId, validatorExist(Post), commentController.getPostComments);
router.post('/:id/comments', validadorId, validatorExist(Post), validatorSchema(schemaPostComment), validatorExistInBody(User, 'idUser'), commentController.addComment);

module.exports = router