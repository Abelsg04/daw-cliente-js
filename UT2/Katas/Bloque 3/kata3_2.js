// Kata 3.2 [Nivel Intermedio]: Validador de Movimientos según Pieza (switch & default)
// Objetivo: Utilizar la sentencia switch para ejecutar acciones distintas según el tipo de pieza de ajedrez seleccionada por el jugador.
// Tareas en kata3_2.js:
// 1. Crea una variable piezaSeleccionada con una figura Unicode (ej. '♞').
// 2. Evalúa la pieza con switch(piezaSeleccionada) describiendo la regla de movimiento para: ♔ (Rey), ♛ (Dama), ♖ (Torre), ♝ (Alfil), ♞ (Caballo) y ♟ (Peón).
// 3. Incluye de forma obligatoria el bloque default para manejar piezas no reconocidas o casillas vacías.
// 4. Asegúrate de colocar la sentencia break al final de cada caso.

const piezaSeleccionada = "♞";
let reglaMovimiento = "";
switch (piezaSeleccionada) {
    case "♔": case "♚":
        reglaMovimiento = "El Rey mueve una casilla en cualquier dirección.";
        break;
    case "♛": case "♕":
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