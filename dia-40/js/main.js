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
