const Joi = require('joi');

const schemaImage = Joi.object({

    postId: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            'number.base': 'postId debe ser un número entero',
            'any.required': 'La imagen debe estar asociada obligatoriamente a un Post'
        }),


    urlimage: Joi.string()
        .uri() // Valida formato http:// o https://
        .required()
        .messages({
            'string.base': 'urlimage debe ser un texto',
            'string.uri': 'urlimage debe ser un enlace web (URL) válido',
            'any.required': 'La URL de la imagen es requerida'
        })

}).unknown(false).messages({
    'object.unknown': 'El atributo {#label} no está permitido en el esquema de imagen',
});

module.exports = { schemaImage };
