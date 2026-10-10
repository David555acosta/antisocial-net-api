const { Router } = require('express')
const router = Router()

const { Post } = require("../db/models")
const { controllerPost } = require("../controllers")

router.get('/', controllerPost.getAllPost)
router.get('/:id', controllerPost.getPostById)
router.post('/', controllerPost.addPost)
router.put('/:id', controllerPost.updatePostById)
router.delete('/:id', controllerPost.deletePostById)
module.exports = router