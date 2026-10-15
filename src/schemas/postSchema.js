const Joi = require("joi");

const schemaPost = Joi.object({
  created_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const fecha = new Date(`${value}T00:00:00`);
      const ahora = new Date();

      if (
        fecha.getFullYear() !== Number(value.slice(0, 4)) ||
        fecha.getMonth() + 1 !== Number(value.slice(5, 7)) ||
        fecha.getDate() !== Number(value.slice(8, 10))
      ) {
        return helpers.error("date.invalid");
      }

      if (
        fecha > new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate())
      ) {
        return helpers.error("date.max");
      }

      return value;
    })
    .required()
    .messages({
      "string.base": "{#label} debe ser una fecha válida",
      "string.pattern.base": "{#label} debe tener formato YYYY-MM-DD",
      "date.invalid": "{#label} no es una fecha real",
      "date.max": "{#label} no puede ser una fecha futura",
      "any.required": "{#label} es requerido",
    }),

  descripcion: Joi.string().trim().min(1).max(500).optional().messages({
    "string.base": "descripcion debe ser un texto",
    "string.empty": "descripcion no puede estar vacía",
    "string.min": "descripcion no puede estar vacía",
    "string.max": "descripcion debe tener como máximo {#limit} caracteres",
  }),
})
  .unknown(false)
  .messages({
    "object.unknown": "El atributo {#label} no está permitido",
  });

const schemaQueryOrder = Joi.object({
  order: Joi.string()
    .insensitive() // No modifica nada , cambia la logica de evaluaciion aceptando mayusculas y minisculas
    .valid("asc", "desc") //la cadena de string que va ser valida
    .uppercase() // convierte Asc = ASC , ASc = ASC..
    .default("DESC") //si no viene nada lo muestra de forma descendent por defecto
    .messages({
      "any.only": "order debe ser ASC o DESC",
      "string.base": "order debe ser un texto",
    }),
})
  .unknown(false)
  .messages({
    "object.unknown": "El parámetro {#label} no está permitido en esta ruta",
  });

<<<<<<< HEAD
module.exports = { schemaPost, schemaQueryOrder };
=======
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


const schemaQueryOrder = Joi.object({
    order: Joi.string()
        .insensitive()
        .valid("asc", "desc")
        .uppercase()
        .default("DESC")
        .messages({
            "any.only": "order debe ser ASC o DESC",
            "string.base": "order debe ser un texto",
        }),
})
    .unknown(false)
    .messages({
        "object.unknown": "El parámetro {#label} no está permitido en esta ruta",
    })

module.exports = { schemaPost , schemaQueryOrder };
>>>>>>> 32e70d36ea5ecb5d82ef81d4d51a8b0d05ddef10
