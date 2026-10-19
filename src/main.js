require('dotenv').config();
const path = require('path');
const express = require("express");
const { sequelize } = require("./db/models")
const routes = require("./routes/index")
const { swaggerDocs } = require("./swagger.conf");

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/redSocial/post', routes.postRoutes)
app.use('/redSocial/users', routes.userRoutes);
app.use('/redSocial/image', routes.imageRoutes)
app.use('/redSocial/followers', routes.followerRoutes)
app.use('/redSocial/tag', routes.tagRoutes)
app.use('/redSocial/comment', routes.commentRoutes)

swaggerDocs(app);
app.listen(PORT, (err) => {
  if (err) {
    console.error(err.message);
    process.exit(1);
  }
  sequelize.sync({ force: true })
  console.log(`La APP está escuchando en el puerto ${PORT}...`);
});
