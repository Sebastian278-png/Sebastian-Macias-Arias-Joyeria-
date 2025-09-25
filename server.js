import express from "express";
import { listarJoyas } from "./inventario.js";

const app = express();
const PORT = 3000;

app.get("/joyas", async (req, res) => {
  try {
    const joyas = await listarJoyas();
    res.json(joyas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener joyas" });
  }
});

app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
