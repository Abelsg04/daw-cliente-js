const piezaSeleccionada = "♞"; // Caballo
let reglaMovimiento = "";
switch (piezaSeleccionada) {
    case "♔": case "♚":
        reglaMovimiento = "El Rey mueve una casilla en cualquier dirección.";
        break;
    case "♛": case "♛":
        reglaMovimiento = "La Dama mueve en cualquier dirección las casillas que quiera.";
        break;
    case "♞": case "♘":
        reglaMovimiento = "El Caballo mueve en forma de L y puede saltar piezas.";
        break;
    case "♟": case "♙":
        reglaMovimiento = "El Peón mueve una casilla hacia adelante.";
        break;
    default:
        reglaMovimiento = "Pieza no seleccionada o tipo desconocido.";
}
console.log(`Regla para ${piezaSeleccionada}: ${reglaMovimiento}`);