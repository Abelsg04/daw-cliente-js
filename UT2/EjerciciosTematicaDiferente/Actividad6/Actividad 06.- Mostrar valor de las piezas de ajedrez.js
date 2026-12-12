function valorPieza(pieza) {
    switch (pieza) {
        case "♙":
            return 1;
        case "♘":
        case "♗":
            return 3;
        case "♖":
            return 5;
        case "♕":
            return 9;
        default:
            return 0; // si no se reconoce la pieza
    }
}
// Ejemplo de uso
console.log(valorPieza("♕")); // debería devolver 9
