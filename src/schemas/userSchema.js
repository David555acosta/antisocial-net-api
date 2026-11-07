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


module.exports = { schemaUser, schemaComment  };