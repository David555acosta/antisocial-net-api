const { Router } = require('express')
const router = Router()


const { Post, Tag } = require("../db/models")
const { controllerPost } = require("../controllers")
const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators")
const { validatorQuery } = require("../middlewares/postValidator")
const { schemaPost, schemaQueryOrder } = require("../schemas/postSchema")


router.get('/', validatorQuery(schemaQueryOrder), controllerPost.getAllPost)
router.get('/:id', validadorId, validatorExist(Post), controllerPost.getPostById)
router.post('/', validatorSchema(schemaPost), controllerPost.addPost)
router.put('/:id', validadorId, validatorExist(Post), validatorSchema(schemaPost), controllerPost.updatePostById)
router.delete('/:id', validadorId, validatorExist(Post), controllerPost.deletePostById)




const postTag = require('../controllers/postTagController');
const { schemaPostTag } = require('../schemas/tag.schema');
const { validatorPostHasNoTag, validatorPostHasTag, validatorTagBody, validatorTagParam } = require('../middlewares/tagValidator');

router.get('/:id/tags', validadorId, validatorExist(Post), postTag.getPostTags);
router.delete('/:id/tags/:idTag', validadorId, validatorExist(Post), validatorTagParam, validatorPostHasTag, postTag.removePostTag);
router.post('/:id/tags', validadorId, validatorExist(Post), validatorSchema(schemaPostTag), validatorTagBody,  postTag.addPostTag);


module.exports = router