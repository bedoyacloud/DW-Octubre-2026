/* 1. MENÚ MÓVIL (hamburguesa) */

const cabecera = document.querySelector(".header");
const botonMenu = document.querySelector(".menu-boton")

function abrirCerrarMenu() {
    cabecera.classList.toggle("header--menu-abierto");
    const abierto = cabecera.classList.contains("header--menu-abierto");
    botonMenu.setAttribute("aria-expanded", abierto)
}

function cerrarMenu() {
    cabecera.classList.remove("header--menu-abierto");
    botonMenu.setAttribute("aria-expanded", false);
}

botonMenu.addEventListener("click", abrirCerrarMenu);

// Al pulsar un enlace del menú, se cierra
document.querySelectorAll(".nav__link").forEach((enlace) => {
enlace.addEventListener("click", cerrarMenu)
});

/* 2. LIGHTBOX (galería de pósters) */
const lightbox = document.querySelector("#lightbox");
const fotos = document.querySelectorAll(".poster__imagen");
const lightboxImagen = lightbox.querySelector(".lightbox__imagen");
const botonCerrar = lightbox.querySelector(".lightbox__cerrar");
const botonAnterior = lightbox.querySelector(".lightbox__flecha--izquierda");
const botonSiguiente = lightbox.querySelector(".lightbox__flecha--derecha");

let indiceActual = 0;

function mostrarFoto(indice) {
  indiceActual = indice;
  lightboxImagen.src = fotos[indiceActual].src;
  lightboxImagen.alt = fotos[indiceActual].alt;
}

function cambiarFoto(pasos) {
  const total = fotos.length;
  const nuevoIndice = (indiceActual + pasos + total) % total;
  mostrarFoto(nuevoIndice);
}

// Al hacer clic en el botón de cada póster, abrimos el lightbox
fotos.forEach((foto, indice) => {
  const botonFoto = foto.closest(".poster__boton");
  botonFoto.addEventListener("click", () => {
    mostrarFoto(indice);
    lightbox.showModal();
  });
});

botonCerrar.addEventListener("click", () => lightbox.close());
botonAnterior.addEventListener("click", () => cambiarFoto(-1));
botonSiguiente.addEventListener("click", () => cambiarFoto(1));

// Cerrar al pulsar en el fondo oscuro
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.close();
  }
});

// Flechas del teclado
document.addEventListener("keydown", (e) => {
  if (!lightbox.open) return;
  if (e.key === "ArrowLeft") cambiarFoto(-1);
  if (e.key === "ArrowRight") cambiarFoto(1);
});
