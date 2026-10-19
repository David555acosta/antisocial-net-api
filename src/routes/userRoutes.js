const { Router } = require('express');
const router = Router();

const { User, Post } = require("../db/models");
const { controllerUser } = require("../controllers");
const { validatorExist, validadorId, validatorSchema } = require("../middlewares/generalValidators/validators");
const { validatorPostHasUser, validadorIdPost } = require("../middlewares/userValidator");
const { schemaUser, schemaComment, validatorCommentOwner } = require("../schemas/userSchema");
const { schemaPost } = require("../schemas/postSchema");

// Endpoints base de Usuario
router.get('/', controllerUser.getUsers);
router.get('/:id', validadorId, validatorExist(User), controllerUser.getUserById);
router.post('/', validatorSchema(schemaUser), controllerUser.createUser);
router.put('/:id', validadorId, validatorExist(User), validatorSchema(schemaUser), controllerUser.updateUserById);
router.delete('/:id', validadorId, validatorExist(User), validatorSchema(schemaUser), controllerUser.deleteUserById);

// Endpoints de Posts asociados a un Usuario
// Endpoints de Posts asociados a un Usuario


router.post(
    '/:id/posts',
    validadorId,
    validatorExist(User),
    validatorSchema(schemaPost),
    controllerUser.createPostByUser
);


router.get(
    '/:id/postsUser',
    validadorId,
    validatorExist(User),
    controllerUser.getUserPosts
);



router.put(
    '/:id/posts/:idPost',
    validadorId,
    validadorIdPost,
    validatorExist(User),
    validatorSchema(schemaPost),
    validatorPostHasUser,
    controllerUser.updatePostByUser
);

router.delete(
    '/:id/posts/:idPost',
    validadorId,
    validadorIdPost,
    validatorExist(User),
    validatorPostHasUser,
    controllerUser.deletePostByUser
);



// Endpoints de Comentarios desde Usuario

router.post(
  '/:id/posts/:idPost/comments',
  validadorId,
  validadorIdPost,
  validatorExist(User),
  validatorExist(Post, 'idPost'),
  validatorSchema(schemaComment),
  controllerUser.addCommentByUserAndPost
);


router.put(
  '/:id/comments/:idComment',
  validadorId,
  validatorExist(User),
  validatorCommentOwner,
  validatorSchema(schemaComment),
  controllerUser.updateCommentByUser
);


router.delete(
  '/:id/comments/:idComment',
  validadorId,
  validatorExist(User),
  validatorCommentOwner,
  controllerUser.deleteCommentByUser
);

module.exports = router;