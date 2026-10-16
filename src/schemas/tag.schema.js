const Joi = require("joi");
const schemaTag = Joi.object({
  description: Joi.string().trim().min(2).max(30).required(),
}).unknown(false);

const schemaPostTag = Joi.object({
  idTag: Joi.number()
    .integer()
    .positive()
    .max(Number.MAX_SAFE_INTEGER)
    .required(),
}).unknown(false);
module.exports = { schemaTag, schemaPostTag };
