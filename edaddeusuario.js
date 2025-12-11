/*Solicita la edad del usuario. Si tiene 18 o más, muestra: “Puedes ingresar al sistema”, de lo contrario “Acceso denegado”*/
let Edad = prompt("Ingresa tu edad:");
Edad = Number(Edad);
if (Edad >= 18) {
    alert("Puedes ingresar al sistema");
} else if (Edad <= 15) {
    alert("Acceso denegado");
}