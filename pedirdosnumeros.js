/* Pide dos números y muestra cuál de los dos es mayor o si son iguales.*/
let num1 = Number(prompt("Ingresar primer numero para saber si es > o = :"));
let num2 = Number(prompt("Ingresar segundo numero para saber si es > o = :"));
if (num1 > num2) {
    console.log("El número 1 es mayor que el número 2");
} else if (num1 < num2) {
    console.log("El número 2 es mayor que el número 1");
} else if (num1 === num2) {
    console.log("Los números son iguales");
}