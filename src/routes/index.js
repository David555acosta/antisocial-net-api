const postRoutes = require("../routes/postRoutes")
const userRoutes = require("../routes/userRoutes")
const imageRoutes = require("../routes/imageRoutes")
const followerRoutes = require("./followerRoutes")
const tagRoutes = require('../routes/tagRoutes');

// Comentarios pendientes: no cargar su router hasta completar User.
module.exports = { postRoutes, userRoutes, imageRoutes, followerRoutes, tagRoutes}
