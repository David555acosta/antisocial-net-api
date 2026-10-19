const { Router } = require('express')
const router = Router()


const { User } = require("../db/models")
const { controllerUser } = require("../controllers")
const { validatorUnique } = require("../middlewares/userValidator.js")
const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators")
const { schemaUser } = require("../schemas/userSchema")


router.get('/', controllerUser.getUsers)
router.get('/:id', validadorId, validatorExist(User) , controllerUser.getUserById)
router.post('/', validatorSchema(schemaUser), validatorUnique(User, 'nickName'), controllerUser.createUser)
router.put('/:id', validadorId, validatorExist(User), validatorSchema(schemaUser), validatorUnique(User, 'nickName'), controllerUser.updateUserById)
router.delete('/:id', validadorId, validatorExist(User), controllerUser.deleteUserById)
module.exports = router