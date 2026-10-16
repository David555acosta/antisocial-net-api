const Joi = require('joi');

const schemaFollower = Joi.object({
    followerId: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            'number.base': 'followerId debe ser un número',
            'number.integer': 'followerId debe ser un número entero',
            'number.positive': 'followerId debe ser mayor que cero',
            'any.required': 'followerId es requerido',
        }),

    followedId: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            'number.base': 'followedId debe ser un número',
            'number.integer': 'followedId debe ser un número entero',
            'number.positive': 'followedId debe ser mayor que cero',
            'any.required': 'followedId es requerido',
        }),
}).unknown(false).messages({
    'object.unknown': 'El atributo {#label} no está permitido',
});

module.exports = { schemaFollower };