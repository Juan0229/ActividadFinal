/*Pide un número del 1 al 7 y muestra el día correspondiente*/
let numero1 = Number(prompt(" Ingresa número del 1 al 7 para mostrar dia de la semana: "));

switch (numero1) {
case 1:
        console.log("Lunes");
        break;
case 2:
        console.log("Martes");
        break;
case 3:
        console.log("Miercoles");
        break;
case 4:
        console.log("Jueves");
        break;
case 5:
        console.log("Viernes");
        break;
case 6:
        console.log("Sabado");
        break;
case 7:
        console.log("Domingo");
        break;
    default:
        console.log("Numero no valido, solo es del 1 al 7.");
}