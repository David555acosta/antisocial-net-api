const { Router } = require('express')
const router = Router()

const { User } = require("../db/models")
const { controllerFollower } = require("../controllers")
const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators")
const { schemaFollower } = require("../schemas/followerSchema")
const { validatorFollowUsersExist, validatorFollowNotExists, validatorFollowParams, validatorFollowExists } 
= require("../middlewares/followerValidator") 

router.get('/', controllerFollower.getAllFollowers)

router.post('/',
    validatorSchema(schemaFollower),
    validatorFollowUsersExist,
    validatorFollowNotExists,
    controllerFollower.addFollower
)

router.delete('/:followerId/:followedId',
    validatorFollowParams,
    validatorFollowExists,
    controllerFollower.deleteFollower
)

router.get('/user/:id/followers', validadorId, validatorExist(User), controllerFollower.getFollowersByUserId)

router.get('/user/:id/following', validadorId, validatorExist(User), controllerFollower.getFollowingByUserId)

module.exports = router