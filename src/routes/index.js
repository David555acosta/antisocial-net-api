const postRoutes = require("../routes/postRoutes")
const userRoutes = require("../routes/userRoutes")
const followerRoutes = require("./followerRoutes")
const tagRoutes = require('../routes/tagRoutes');

// Comentarios pendientes: no cargar su router hasta completar User.
module.exports = { postRoutes, userRoutes, followerRoutes, tagRoutes}
