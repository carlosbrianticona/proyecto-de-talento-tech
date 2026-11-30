// Lógica del carrito: cada función lee el carrito, lo modifica y lo guarda
import { obtenerCarrito, guardarCarrito } from "./storage.js";

export const agregarAlCarrito = (juego) => {
  const carrito = obtenerCarrito();
  carrito.push(juego);
  guardarCarrito(carrito);
};

export const eliminarProducto = (indice) => {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
};

export const vaciarCarrito = () => {
  guardarCarrito([]);
};

export const calcularTotal = (carrito) => {
  return carrito.reduce((acumulado, juego) => acumulado + juego.precio, 0);
};
