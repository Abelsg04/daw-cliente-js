// Contexto:
// Queremos crear un programa que muestre cómo se mueve una pieza de ajedrez según el símbolo que elija el jugador:
//     ♕ → Dama
//     ♖ → Torre
//     ♔ o ♚ → Rey (blanco o negro)
//
// Pasos a realizar:
//     Usar un switch para mostrar un mensaje con el movimiento de la pieza.
//     Agrupar casos (♔ y ♚) para que tengan el mismo comportamiento.
//     Usar default para manejar un símbolo que no corresponda a ninguna pieza.
// Retos opcionales (implican investigación)
//     Añadir más piezas (♗, ♘, ♙) con su explicación de movimientos.
//     Agrupar rey blanco (♔) y rey negro (♚) en un mismo case. Lo mismo con el resto de piezas negras.
//     Añadir un mensaje que indique:
//         Si la pieza es mayor (dama, torre, rey).
//         O si es menor (alfil, caballo, peón).

let pieza="♔";
switch (pieza) {
    case "♕":
        console.log("La dama se mueve en vertical, horizontal y diagonal el numero de casillas que quieras");
        break;
    case "♖":
        console.log("La torre se mueve en vertical y horizontal el numero de casillas que quieras");
        break;
    case "♔":
    case "♚":
        console.log("El rey se mueve en vertical, horizontal y diagonal de 1 en uno mientras que no entre en jaque");
        break;
    case "♗":
        console.log("El alfil se mueve de forma vertical en cualquier direccion el numero de casillas que quieras");
        break;
    case "♘":
        console.log("El caballo se mueve en forma de L en cualquier direccion y puede saltar por encima de casillas");
        break;
    case "♙":
        console.log("El alfil solo se mieve hacia delante. Se mueve de 1 casilla en 1 a no ser que sea su primer movimiento que se puede mover hasta 2. A la hora de comer solo puede en vertical");
        break;
    default:
        console.log("La pieza no es valida")
}