import express from "express";
import { env } from "node:process";
import { cwd } from "node:process";

import { getAll } from "./routes/mundiales/getAll.js";
import { getBySlug } from "./routes/mundiales/getBySlug.js";
import { getByCampeon } from "./routes/mundiales/getByCampeon.js";
import { random } from "./routes/mundiales/random.js";
import { search } from "./routes/mundiales/search.js";

const app = express();
app.enable("strict routing");

const { HOST, PORT } = env;
const PATH = cwd();

app.get("/", (req, res) => {
  res.json({
    api: "Copa Mundial FIFA API",
    version: "1.0",
    rutas: [
      "GET /mundiales",
      "GET /mundiales?include=full",
      "GET /mundial/:slug",
      "GET /campeon/:pais",
      "GET /random",
      "GET /search/:text",
      "GET /imagenes/:imagen"
    ]
  });
});

app.get("/mundiales", getAll);
app.get("/mundial/:slug", getBySlug);
app.get("/campeon/:pais", getByCampeon);
app.get("/random", random);
app.get("/search/:text", search);

app.use("/imagenes", express.static(`${PATH}/public/covers`));

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.listen(PORT, HOST, () =>
  console.log(`Servidor escuchando: http://${HOST}:${PORT}/`)
);
