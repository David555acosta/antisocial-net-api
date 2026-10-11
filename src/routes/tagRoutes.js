const { Router } = require('express');
const router = Router();
const { Tag } = require('../db/models');
const { controllerTag } = require('../controllers');
const { validatorExist, validadorId, validatorSchema } = require('../middlewares/generalValidators/validators');
const { validatorTagNameUnique } = require('../middlewares/tagValidator');
const { schemaTag } = require('../schemas/tag.schema');

router.get('/', controllerTag.getTags);
router.post('/', validatorSchema(schemaTag), validatorTagNameUnique, controllerTag.addTag);
router.get('/:id', validadorId, validatorExist(Tag), controllerTag.getTagById);
router.put('/:id', validadorId, validatorExist(Tag), validatorSchema(schemaTag), validatorTagNameUnique, controllerTag.updateTag);
router.delete('/:id', validadorId, validatorExist(Tag), controllerTag.deleteTag);
router.get('/:id/posts', validadorId, validatorExist(Tag), controllerTag.getTagWithPosts);

module.exports = router;