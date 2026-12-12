// FASE 1
// Crea una función llamada movimientosPosibles(pieza) que reciba una pieza (por ejemplo "♘") y devuelva un array con los movimientos posibles básicos de esa pieza.
//     Por ejemplo:
//     movimientosPosibles("♘");
//     // ➜ ["L", "2 adelante 1 al lado", "2 al lado 1 adelante"]
//
//     movimientosPosibles("♗");
//     // ➜ ["diagonales hacia adelante", "diagonales hacia atrás"]
//
// Requisitos:
//     Usa un switch dentro de la función.
//     Devuelve siempre un array de strings con los posibles movimientos.
//     Si la pieza no es reconocida, devuelve un array con ["Movimiento desconocido"].
//     Usa arrow functions para las funciones auxiliares si las incluyes.
//
//     FASE 2
//     Crea una función mostrarMovimientos(piezas) que reciba un array de piezas y muestre por consola todos sus movimientos posibles usando la función anterior.
//     Asegúrate de usar un bucle y practicar la modularización.


function movimientosPosibles(pieza){
    switch (pieza) {
        case "♕":
            return ["adelante", "atrás", "izquierda", "derecha", "diagonales hacia adelante", "diagonales hacia atrás"];
        case "♖":
            return ["adelante", "atrás", "izquierda", "derecha"];
        case "♔":
            return ["1 casilla adelante", "1 casilla atrás", "1 casilla izquierda", "1 casilla derecha", "1 casilla en diagonal"];
        case "♗":
           return ["diagonales hacia adelante", "diagonales hacia atrás"];
        case "♘":
            return ["L", "2 adelante 1 al lado", "2 al lado 1 adelante", "2 atrás 1 al lado", "2 al lado 1 atrás"];
        case "♙":
            return ["1 casilla adelante", "2 casillas adelante (primer movimiento)", "1 casilla diagonal (captura)"];
        default:
            return ["Movimiento desconocido"];
    }
}
function mostrarMovimientos(piezas){
    for (let i = 0; i < piezas.length; i++) {
        const pieza = piezas[i];
        const movimiento = movimientosPosibles(pieza);
        console.log(`Pieza actual ${pieza}: ${movimiento.join(", ")}`);
    }
}
const piezaSuelta = "♘";
console.log(movimientosPosibles(piezaSuelta));

const listaPiezas = ["♖", "♗", "♕", "♙", "★"];
mostrarMovimientos(listaPiezas);
