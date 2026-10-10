const { Router } = require('express')
const router = Router()


const { Post } = require("../db/models")
const { controllerPost } = require("../controllers")
const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators")
const { schemaPost } = require("../schemas/postSchema")


router.get('/', controllerPost.getAllPost)
router.get('/:id', validadorId, validatorExist(Post) , controllerPost.getPostById)
router.post('/', validatorSchema(schemaPost), controllerPost.addPost)
router.put('/:id', validadorId, validatorExist(Post), validatorSchema(schemaPost), controllerPost.updatePostById)
router.delete('/:id', validadorId, validatorExist(Post), controllerPost.deletePostById)
module.exports = router