/* 5. Pide la edad de una persona.
 Menor de 12 → 50% de descuento
 13 a 18 → 25%
 Mayor de 18 → sin descuento */
let edad1 = Number(prompt("Ingresa tu edad:"));
let descuento;

if (edad1 < 12) {
    descuento = 0.5;
    console.log("El descuento por ser menor es del 50%: " + descuento);
} else if (edad1 >= 12 && edad1 <= 18) {
    descuento = 0.25;
    console.log("El descuento por ser adolescente es del 25%: " + descuento);
} else if (edad1 > 18) {
    descuento = 0;
    console.log("No tienes descuento, ya eres mayor: " + descuento);
}
