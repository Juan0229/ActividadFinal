/* Pide la temperatura actual.
 Si es menor a 15 → “Hace frío”.
 Entre 15 y 25 → “Clima agradable”.
 Mayor a 25 → “Hace calor”. */

let temperaturaActual = Number(prompt("Ingresa la temperatura actual:"));
if (temperaturaActual < 15) {
    console.log("Hace frio");
} else if (temperaturaActual >= 15 && temperaturaActual <= 25) {
    console.log("Clima agradable");
} else if (temperaturaActual > 25) {
    console.log("Hace calor");
}
