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

/* VALIDACIÓN DEL FORMULARIO DE CONTACTO */
const formulario = document.querySelector(".formulario");
const campoNombre = document.querySelector("#nombre");
const campoEmail = document.querySelector("#email");
const campoMensaje = document.querySelector("#mensaje");
const campoArchivo = document.querySelector("#adjunto");
const feedback = document.querySelector(".formulario__feedback");

const TAMANO_MAXIMO = 900 * 1024; // 900 KB en bytes, igual que el límite de las imágenes

function emailEsValido(valor) {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(valor);
}

function marcarError(campo) {
  campo.classList.add("formulario__input--invalido");
}

function quitarError(campo) {
  campo.classList.remove("formulario__input--invalido");
}

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  let formularioValido = true;

  if (campoNombre.value.trim() === "") {
    marcarError(campoNombre);
    formularioValido = false;
  } else {
    quitarError(campoNombre);
  }

  if (campoEmail.value.trim() === "" || !emailEsValido(campoEmail.value.trim())) {
    marcarError(campoEmail);
    formularioValido = false;
  } else {
    quitarError(campoEmail);
  }

  if (campoMensaje.value.trim() === "") {
    marcarError(campoMensaje);
    formularioValido = false;
  } else {
    quitarError(campoMensaje);
  }

  // Validación del archivo adjunto
  const archivo = campoArchivo.files[0];
  if (archivo) {
    if (!archivo.type.startsWith("image/")) {
      marcarError(campoArchivo);
      formularioValido = false;
    } else if (archivo.size > TAMANO_MAXIMO) {
      marcarError(campoArchivo);
      formularioValido = false;
    } else {
      quitarError(campoArchivo);
    }
  }

  if (formularioValido) {
    feedback.textContent = "¡Gracias, " + campoNombre.value.trim() + "! Tu mensaje se ha enviado correctamente.";
    feedback.classList.remove("formulario__feedback--error");
    feedback.classList.add("formulario__feedback--exito");
    formulario.reset();
  } else {
    feedback.textContent = "Revisa los campos marcados antes de enviar.";
    feedback.classList.remove("formulario__feedback--exito");
    feedback.classList.add("formulario__feedback--error");
  }
});

/* MOSTRAR / ESCONDER (Leer más) */
const botonHistoria = document.querySelector("#boton-historia");
const historiaCompleta = document.querySelector("#historia-completa");

botonHistoria.addEventListener("click", () => {
  const estabaOculto = historiaCompleta.hidden;
  historiaCompleta.hidden = !estabaOculto;
  botonHistoria.textContent = estabaOculto ? "Leer menos" : "Leer más";
  botonHistoria.setAttribute("aria-expanded", estabaOculto);
});
