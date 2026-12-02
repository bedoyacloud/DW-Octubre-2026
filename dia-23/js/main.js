//1.1
const parrafoUno = document.querySelector("#message1")
parrafoUno.textContent = "Hola Bedoya";

// 1.2
const   parrafoDos = document.querySelector("#message2")
parrafoDos.style.color = "green";

//1.3
const parrafoTres = document.querySelector("#message3")
const btnRojo = document.querySelector("#btnRojo")
const btnAzul = document.querySelector("#btnAzul")

btnRojo.addEventListener("click", () => {
    parrafoTres.style.color = "red"
})
btnAzul.addEventListener("click", () => {
    parrafoTres.style.color = "blue"
})

//2
const PI =3.1416;
let radio = 5;

function areaCirculo(r) {
    return PI * r * r;
}

console.log(areaCirculo(radio));

//3
const boton = document.querySelector("#miBoton");

boton.addEventListener("click", () => {
    alert("¡Hola, Bedoya!");
});