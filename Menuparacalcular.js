/* Muestra un menú: sumar, restar, multiplicar, dividir.
Según la opción elegida, realiza la operación correspondiente con dos números.*/
let opciones = Number(prompt("Elige una opción:n1: Sumar n2: Restar n3: Multiplicar n4: Dividir"));
let NumA = Number(prompt("Ingresa el primer número:"));
let NumB = Number(prompt("Ingresa el segundo número:"));
switch (opciones) {
case 1:
        console.log("La suma es: " + (NumA + NumB));
        break;
case 2:
        console.log("La resta es: " + (NumA - NumB));
        break;
case 3:
        console.log("La multiplicacion es: " + (NumA * NumB));
        break;
case 4:
        console.log("La division es: " + (NumA / NumB));
        break;
 default: 
 console.log("Opción no válida");
}
       
