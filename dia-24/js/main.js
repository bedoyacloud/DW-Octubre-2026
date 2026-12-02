const texto = document.querySelector("#texto");
const btnMostrar = document.querySelector("#btnMostrar");
const resultado = document.querySelector("#resultado");

btnMostrar.addEventListener("click", () => {
    resultado.textContent = texto.value;
});

const num1 = document.querySelector("#num1");
const num2 = document.querySelector("#num2");
const btnSumar = document.querySelector("#btnSumar");
const suma = document.querySelector("#suma");

btnSumar.addEventListener("click", () => {
    const total = parseFloat(num1.value) + parseFloat(num2.value);
    suma.textContent = "Valor suma: " + total;
});
