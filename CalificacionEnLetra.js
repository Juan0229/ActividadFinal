/* Solicita al usuario una calificación en letra (A, B, C, D o F) y, utilizando una estructura
switch, muestra un mensaje correspondiente según la siguiente tabla:
 A → Mayor a 4.5 — Excelente 
 B → Mayor a 4.0 — Bueno
 C → Mayor a 3.0 — Aprobado
 D → Menor a 3.0 — Reprobado
 F → 0 — Muy deficiente.
*/
let calificacion = prompt("Ingresa tu calificacion (A, B, C, D o F):");
switch (calificacion) {
    case "A":
        console.log("Tu nota es Excelente superior a 4,5");
        break;
    case "B":
        console.log("Tu nota es buena, es mayor a 4,0");
        break;
    case "C":
        console.log("Tu nota es Aprobado, es mayor a 3,0");
        break;
    case "D":
        console.log("Tu nota es Reprobado, es menor a 3,0");
        break;
    case "F":
        console.log("Tu nota es Muy deficiente, es menor a 0");
        break;
    default:
        console.log("Calificación no valida");
}
