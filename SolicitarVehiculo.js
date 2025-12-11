/* Solicita al usuario que elija un tipo de vehículo entre las siguientes opciones:
 Carro
 Moto
 Bicicleta 
Muestra un mensaje diferente dependiendo del vehículo seleccionado.
Si el usuario ingresa una opción que no corresponde a ninguna de las anteriores, debe
mostrarse un mensaje indicando que la selección no es válida.*/
let vehiculo = prompt("Ingresa un vehiculo (Carro, Moto, Bicicleta):");
switch (vehiculo) {
    case "Carro":
        console.log("Has seleccionado un Carro");
        break;
    case "Moto":
        console.log("Has seleccionado una Moto");
        break;
    case "Bicicleta":
        console.log("Has seleccionado una Bicicleta");
        break;
    default:
    console.log("la seleccion no es valida , no tienes mas opciones");
}