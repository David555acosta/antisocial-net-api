const { Comment } = require('../db/models');
const Joi = require('joi');

const schemaUser = Joi.object({
    nickName: Joi.string()
        .trim()
        .min(4)
        .max(20)
        .required()
        .messages({
            'string.base': '{#label} debe ser un texto',
            'string.empty': '{#label} no puede estar vacío',
            'string.min': '{#label} debe tener al menos {#limit} caracteres',
            'string.max': '{#label} debe tener como máximo {#limit} caracteres',
            'any.required': '{#label} es requerido',
        }),
});

const schemaComment = Joi.object({
    content: Joi.string()
        .trim()
        .min(1)
        .required()
        .messages({
            'string.base': '{#label} debe ser un texto',
            'string.empty': '{#label} no puede estar vacío',
            'any.required': '{#label} es requerido'
        })
});

const validatorCommentOwner = async (req, res, next) => {
    try {
        const { id: userId, idComment } = req.params;

        const comment = await Comment.findByPk(idComment);

        if (!comment) {
            return res.status(404).json({
                message: `El comentario con id ${idComment} no existe`
            });
        }

        if (comment.idUser !== Number(userId)) {
            return res.status(403).json({
                message: 'No tienes permisos para modificar o eliminar un comentario que no es tuyo'
            });
        }

        req.comment = comment;
        next();
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

module.exports = { schemaUser, schemaComment, validatorCommentOwner };