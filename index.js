const express = require("express");
const app = express();
const port = 3000;
const pageRouter = require("./pageRouter");

app.use(pageRouter);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
