const postRoutes = require('./postRoutes');
const tagRoutes = require('./tagRoutes');
const postRoutes = require("../routes/postRoutes")
const userRoutes = require("../routes/userRoutes")
const imageRoutes = require("../routes/imageRoutes")

// Comentarios pendientes: no cargar su router hasta completar User.
module.exports = { postRoutes, tagRoutes };
module.exports = { postRoutes, userRoutes, imageRoutes }
