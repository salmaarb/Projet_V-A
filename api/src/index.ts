import express from "express";
import "reflect-metadata";
const app = express();

app.get("/", (_req, res) => {
  res.send({ message: "Hello world" });
});

app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});