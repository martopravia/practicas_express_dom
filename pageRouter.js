const express = require("express");
const pageRouter = express.Router();

pageRouter.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
  console.log("Hola desde home");
});

pageRouter.get("/multiply", (req, res) => {
  const num1 = Number(req.query.num1);
  const num2 = Number(req.query.num2);
  const result = num1 * num2;
  res.json({ resultado: result });
  console.log("Estoy multiplicando");
});
module.exports = pageRouter;
