// ---------- NIVEL 1 ----------
// 1.1 Objeto y acceso a propiedades
const alumno = {
    nombre: "Carlos",
    apellido: "Bedoya",
    edad: 49,
    curso: "Diseño Web",
    // 1.3 Método
    nombreCompleto() {
        console.log(this.nombre + " " + this.apellido);
    }
};

console.log(alumno.nombre);
console.log(alumno.apellido);
console.log(alumno.edad);
console.log(alumno.curso);

// 1.2 Desestructuración
const { nombre, apellido, edad, curso } = alumno;
console.log(nombre, apellido, edad, curso);

// 1.3 Llamar al método
alumno.nombreCompleto();

// ---------- NIVEL 2 ----------
// 2.1 Copia de un objeto con spread
const copiaAlumno = { ...alumno };
copiaAlumno.nombre = "Otro";
console.log(alumno.nombre, copiaAlumno.nombre); 

// 2.2 Juntar arrays con spread
const frutas = ["manzana", "piña"];
const verduras = ["lechuga", ""];
const todo = [...frutas, ...verduras];
console.log(todo);

// 2.3 Rest en una función
function sumar(...numeros) {
    let total = 0;
    for (const n of numeros) {
        total = total + n;
    }
    return total;
}
console.log(sumar(1, 2, 3, 4)); // 10