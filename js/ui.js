// Funciones visuales que usan varias páginas
import { obtenerCarrito } from "./storage.js";

export const actualizarContador = () => {
  const contador = document.getElementById("contador");
  contador.textContent = obtenerCarrito().length;
};

export const formatoPrecio = (precio) => {
  return "$" + precio.toLocaleString("es-AR");
};
