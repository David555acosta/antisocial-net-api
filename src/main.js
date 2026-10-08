const express = require("express");
const db = require("./db/models/index");
const PORT = 3000;

const app = express();

app.use(express.json());


app.listen(PORT, (err) => {
  if (err) {
    console.error(err.message);
    process.exit(1);
  }
  db.sequelize.sync();
  console.log(`la APP esta escuchando en el puerto ${PORT}...`);
});
