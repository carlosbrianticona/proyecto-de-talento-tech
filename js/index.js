import { agregarAlCarrito } from "./funcionesCarrito.js";
import { actualizarContador, formatoPrecio } from "./ui.js";

const grilla = document.getElementById("grilla");

const crearTarjeta = (juego) => {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("card");

  const img = document.createElement("img");
  img.src = juego.img;
  img.alt = `Portada de ${juego.nombre}`;

  const cuerpo = document.createElement("div");
  cuerpo.classList.add("card-cuerpo");

  const plataforma = document.createElement("p");
  plataforma.classList.add("plataforma");
  plataforma.textContent = `${juego.plataforma} · ${juego.genero}`;

  const titulo = document.createElement("h3");
  titulo.textContent = juego.nombre;

  const descripcion = document.createElement("p");
  descripcion.classList.add("descripcion");
  descripcion.textContent = juego.descripcion;

  const precio = document.createElement("p");
  precio.classList.add("precio");
  precio.textContent = formatoPrecio(juego.precio);

  const boton = document.createElement("button");
  boton.classList.add("btn");
  boton.textContent = "Agregar al carrito";

  boton.addEventListener("click", () => {
    agregarAlCarrito(juego);
    actualizarContador();

    // Avisa que se agregó y vuelve al texto original
    boton.textContent = "Agregado ✓";
    boton.classList.add("agregado");
    setTimeout(() => {
      boton.textContent = "Agregar al carrito";
      boton.classList.remove("agregado");
    }, 1200);
  });

  cuerpo.append(plataforma, titulo, descripcion, precio, boton);
  tarjeta.append(img, cuerpo);
  return tarjeta;
};

const renderizarProductos = async () => {
  try {
    const respuesta = await fetch("./data/juegos.json");
    if (!respuesta.ok) throw new Error("No se pudo cargar el catálogo");
    const juegos = await respuesta.json();

    juegos.forEach((juego) => {
      grilla.appendChild(crearTarjeta(juego));
    });
  } catch (error) {
    console.error(error);
    grilla.textContent = "No pudimos cargar los juegos. Abrí el sitio con Live Server.";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();
  renderizarProductos();
});
