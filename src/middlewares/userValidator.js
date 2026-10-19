const { Op } = require('sequelize')

const validatorUnique = (modelo, campo) => {
    return async (req, res, next) => {
        try {
            const where = { [campo]: req.body[campo] }

            // En un PUT, ignoramos al propio usuario para poder guardar sin cambiar el nick
            if (req.params.id) where.id = { [Op.ne]: req.params.id }

            const existe = await modelo.findOne({ where })
            if (existe) {
                return res.status(409).json({
                    errores: [{ atributo: campo, error: `${campo} ya está en uso` }]
                })
            }
            next()
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
}

const { Post } = require('../db/models');

const validadorIdPost = (req, res, next) => {
  const { idPost } = req.params;
  if (!/^\d+$/.test(idPost) || Number(idPost) <= 0) {
    return res.status(400).json({
      message: `El idPost ${idPost} debe ser un número entero mayor a 0`
    });
  }
  next();
};

const validatorPostHasUser = async (req, res, next) => {
  const { id: userId, idPost } = req.params;

  const post = await Post.findOne({
    where: { id: idPost, userId }
  });

  if (!post) {
    return res.status(404).json({
      message: `El post con id ${idPost} no pertenece al usuario con id ${userId}`
    });
  }

  next();
};


module.exports = { validadorIdPost, validatorPostHasUser, validatorUnique };
