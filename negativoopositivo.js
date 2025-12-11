/* Pide un número, indica si es positivo, negativo o cero */
let n1 = Number(prompt("Ingresa un numero, verificar si es positivo,negativo o es cero:"));
if (n1 > 0) {
    console.log("El numero es positivo: " + n1);
}
else if (n1 == 0) {
    console.log("El numero es cero: " + n1);
}
else {
    console.log("El numero es negativo: " + n1);
}

