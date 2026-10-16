const { Router } = require('express')
const router = Router()

const { User } = require("../db/models")
const { controllerFollower } = require("../controllers")
const { validatorExist, validadorId } = require("../middlewares/generalValidators/validators")
const { validatorSchema } = require("../middlewares/generalValidators/validators")
const { schemaFollower } = require("../schemas/followerSchema")

router.get('/', controllerFollower.getAllFollowers)

router.post('/', validatorSchema(schemaFollower), controllerFollower.addFollower)

router.delete('/:followerId/:followedId', controllerFollower.deleteFollower)

router.get('/user/:id/followers', validadorId, validatorExist(User), controllerFollower.getFollowersByUserId)

router.get('/user/:id/following', validadorId, validatorExist(User), controllerFollower.getFollowingByUserId)

module.exports = router