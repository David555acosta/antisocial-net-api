    const { Router } = require('express')
    const router = Router()

    const { PostImage } = require("../db/models")

    // IMPORTACIÓN DIRECTA: Traemos los métodos directo del archivo sin pasar por el index general
    const { getAllImage, getImageId, uploadImage, deleteImageId, updateImageId } = require("../controllers/imageController")

    const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators")
    const { schemaImage } = require("../schemas/imageSchema")


    router.get('/', getAllImage)

    router.get('/:id', validadorId, validatorExist(PostImage), getImageId)

    router.post('/', validatorSchema(schemaImage), uploadImage)

    router.put('/:id', validadorId, validatorExist(PostImage), validatorSchema(schemaImage), updateImageId)
    
    router.delete('/:id', validadorId, validatorExist(PostImage), deleteImageId)

    module.exports = router
