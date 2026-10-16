const controllerPost = require('./postController');
const controllerTag = require('./tagController');
module.exports = { controllerPost, controllerTag };
const controllerPost = require("../controllers/postController")
const controllerUser = require("../controllers/userController")


module.exports = { controllerPost , controllerUser }