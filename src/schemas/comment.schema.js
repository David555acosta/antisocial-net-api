const Joi = require('joi');
const id = Joi.number().integer().positive().max(Number.MAX_SAFE_INTEGER).required();
const content = Joi.string().trim().min(1).max(2000).required();
const schemaComment = Joi.object({ content, idUser: id, idPost: id }).unknown(false);
const schemaPostComment = Joi.object({ content, idUser: id }).unknown(false);
const schemaCommentUpdate = Joi.object({ content }).unknown(false);
module.exports = { schemaComment, schemaPostComment, schemaCommentUpdate };
