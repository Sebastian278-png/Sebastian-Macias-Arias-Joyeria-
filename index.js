import { agregarJoya, listarJoyas, buscarJoya } from "./inventario.js";

// Ejemplo de uso
async function main() {
  const codigo = await agregarJoya("Anillo Oro", "Oro 18k", 10, 250000.00, "Anillo de oro elegante");
  console.log("Nueva joya agregada con código:", codigo);

  const joyas = await listarJoyas();
  console.log("Inventario actual:", joyas);

  const buscada = await buscarJoya(codigo);
  console.log("Resultado de búsqueda:", buscada);
}

main();
