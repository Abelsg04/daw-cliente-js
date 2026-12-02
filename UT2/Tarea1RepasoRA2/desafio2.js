let reyMovido = false;
let torreMovida = false;
let enJaque = false;
let enroque = false;
if (reyMovido && torreMovida && enJaque) {
    enroque = true;
} else {
    console.log("No se puede enrocar");
}
let nombrePieza = "caballo";
switch (nombrePieza) {
    case "peon":
        console.log(
            "Avanza 1 casilla hacia adelante o tambien 2 si es su primer movimiento y captura en diagonal.",
        );
        break;
    case "caballo":
        console.log(
            "Se mueve en forma de 'L'. Es la única pieza que puede saltar sobre otras.",
        );
        break;
    case "alfil":
        console.log("Se mueve en diagonal cualquier número de casillas libres.");
        break;
    case "torre":
        console.log(
            "Se mueve en horizontal o vertical cualquier número de casillas libres.",
        );
        break;
    case "dama":
        console.log(
            "Se mueve en cualquier dirección (horizontal, vertical o diagonal) el numero de casillas libres que quuiera.",
        );
        break;
    case "rey":
        console.log("Se mueve 1 casilla en cualquier dirección.");
        break;
    default:
        console.log("Escribe bien la pieza");
        break;
}
let fila = 8;
let promocion = fila === 1 || fila === 8 ? "Dama" : "Peon";
if (promocion !== "Peon") {
    console.log(`La pieza de la fila ${fila} ahora es ${promocion}`);
}