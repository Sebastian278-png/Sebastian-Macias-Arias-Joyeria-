import { db } from "./db.js";

// Buscar joya por código
export async function buscarJoya(codigo) {
  const [rows] = await db.execute("SELECT * FROM joyas WHERE codigo = ?", [codigo]);
  return rows;
}

// Insertar nueva joya
export async function agregarJoya(nombre, material, stock, precio, descripcion) {
  const codigo = `jewel_${Date.now()}`;
  await db.execute(
    "INSERT INTO joyas (codigo, nombre, material, stock, precio, descripcion) VALUES (?, ?, ?, ?, ?, ?)",
    [codigo, nombre, material, stock, precio, descripcion]
  );
  return codigo;
}

// Actualizar stock de una joya
export async function actualizarStock(codigo, nuevoStock) {
  await db.execute("UPDATE joyas SET stock = ? WHERE codigo = ?", [nuevoStock, codigo]);
}

// Eliminar joya
export async function eliminarJoya(codigo) {
  await db.execute("DELETE FROM joyas WHERE codigo = ?", [codigo]);
}

// Listar todas las joyas
export async function listarJoyas() {
  const [rows] = await db.execute("SELECT * FROM joyas");
  return rows;
}
