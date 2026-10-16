const Joi = require('joi');

const schemaImage = Joi.object({
    idPost: Joi.number().integer().positive().optional().messages({
        'number.base': 'El idPost debe ser un número',
        'number.integer': 'El idPost debe ser un entero',
        'number.positive': 'El idPost debe ser un número mayor a 0'
    }),
    urlimage: Joi.string().uri().optional().messages({
        'string.base': 'urlimage debe ser un texto',
        'string.uri': 'urlimage debe ser un enlace web (URL) válido'
    })
}).unknown(false).messages({
    'object.unknown': 'El atributo {#label} no está permitido en el esquema de imagen',
});

module.exports = { schemaImage };