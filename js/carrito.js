import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito, calcularTotal } from "./funcionesCarrito.js";
import { actualizarContador, formatoPrecio } from "./ui.js";

const contenedor = document.getElementById("contenido-carrito");

const renderizarCarrito = () => {
  const carrito = obtenerCarrito();
  contenedor.innerHTML = "";
  actualizarContador();

  // Si no hay nada, mostramos un mensaje y cortamos acá
  if (carrito.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.textContent = "Tu carrito está vacío.";

    const enlace = document.createElement("a");
    enlace.classList.add("btn", "btn-primario");
    enlace.href = "../index.html#catalogo";
    enlace.textContent = "Ver catálogo";

    contenedor.append(mensaje, enlace);
    return;
  }

  const lista = document.createElement("ul");
  lista.classList.add("lista-carrito");

  carrito.forEach((juego, indice) => {
    const item = document.createElement("li");
    item.classList.add("linea");

    const img = document.createElement("img");
    img.src = "../" + juego.img; // esta página está dentro de /pages
    img.alt = `Portada de ${juego.nombre}`;

    const info = document.createElement("div");
    const titulo = document.createElement("h3");
    titulo.textContent = juego.nombre;
    const plataforma = document.createElement("p");
    plataforma.classList.add("plataforma");
    plataforma.textContent = juego.plataforma;
    info.append(titulo, plataforma);

    const precio = document.createElement("p");
    precio.classList.add("precio");
    precio.textContent = formatoPrecio(juego.precio);

    const eliminar = document.createElement("button");
    eliminar.classList.add("btn-texto");
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => {
      eliminarProducto(indice);
      renderizarCarrito();
    });

    item.append(img, info, precio, eliminar);
    lista.appendChild(item);
  });

  const resumen = document.createElement("div");
  resumen.classList.add("resumen");

  const total = document.createElement("p");
  total.classList.add("resumen-total");
  total.textContent = `Total: ${formatoPrecio(calcularTotal(carrito))}`;

  const vaciar = document.createElement("button");
  vaciar.classList.add("btn", "btn-secundario");
  vaciar.textContent = "Vaciar carrito";
  vaciar.addEventListener("click", () => {
    if (confirm("¿Querés vaciar el carrito?")) {
      vaciarCarrito();
      renderizarCarrito();
    }
  });

  resumen.append(total, vaciar);
  contenedor.append(lista, resumen);
};

document.addEventListener("DOMContentLoaded", renderizarCarrito);
