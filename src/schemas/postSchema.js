const Joi = require('joi');

const schemaPost = Joi.object({
    
    created_at: Joi.date().iso().required().messages({
        'date.base': '{#label} debe ser una fecha válida',
        'date.format': '{#label} debe tener formato YYYY-MM-DD',
        'date.max': '{#label} no puede ser una fecha futura',
        'any.required': '{#label} es requerido',
    }),

    descripcion: Joi.string()
        .trim()
        .min(1)
        .max(500)
        .optional()
        .messages({
            'string.base': 'descripcion debe ser un texto',
            'string.empty': 'descripcion no puede estar vacía',
            'string.min': 'descripcion no puede estar vacía',
            'string.max': 'descripcion debe tener como máximo {#limit} caracteres',
        }),

}).unknown(false).messages({
    'object.unknown': 'El atributo {#label} no está permitido',
});

module.exports = { schemaPost };