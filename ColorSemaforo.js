/* Solicita al usuario ingresar un color del semáforo (rojo, amarillo o verde).
debe mostrar la acción que debe realizar según el color ingresado.
Las acciones sugeridas son:
 Rojo → Detenerse inmediatamente
 Amarillo → Precaución, prepárese para detenerse
 Verde → Puede avanzar con seguridad
El programa debe:
1. Aceptar el color en mayúsculas o minúsculas.
2. Mostrar la acción correspondiente según el color.
3. Si el usuario ingresa un color diferente a los permitidos, debe aparecer un mensaje
indicando que el color no es válido.
4. Opcional: permitir seguir pidiendo colores hasta que el usuario escriba &quot;salir&quot;. */

let color = prompt("Ingresa un color del semaforo (rojo, amarillo o verde):");
switch (color) {
    case "Rojo":
    case "rojo":
        console.log("Detenerse inmediatamente");
        break;
}
switch (color) {
    case "Amarillo":
    case "amarillo":
        console.log("Precaucion,prepárese para detenerse");
        break;

}
switch (color) {
    case "Verde":
    case "verde":
        console.log("Puede avanzar con seguridad");
        break;
}

