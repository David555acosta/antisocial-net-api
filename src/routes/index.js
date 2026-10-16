const tagRoutes = require('../routes/tagRoutes');
const postRoutes = require("../routes/postRoutes")
const userRoutes = require("../routes/userRoutes")
const imageRoutes = require("../routes/imageRoutes")

// Comentarios pendientes: no cargar su router hasta completar User.
module.exports = { postRoutes, userRoutes, imageRoutes, tagRoutes }
