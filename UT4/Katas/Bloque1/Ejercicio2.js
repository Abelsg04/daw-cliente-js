// Kata 1.2: Captura de Pieza
// Enunciado: Escribe una función capturarPieza(capturadas, pieza) que añada la pieza al array y devuelva la nueva longitud.

function capturarPieza(capturadas, pieza) {
    capturadas.push(pieza);
    return capturadas.length;
}

// === BATERÍA DE COMPROBACIONES (Generada por IA) ===
let piezasCapturadas = ["♙", "♘"];

console.log("Array inicial:", piezasCapturadas);

// 1. Primera captura (añade alfil y devuelve 3)
let nuevaLongitud1 = capturarPieza(piezasCapturadas, "♗");
console.log("Nueva longitud tras capturar ♗:", nuevaLongitud1);
console.log("Array actualizado:", piezasCapturadas);

// 2. Segunda captura (añade dama y devuelve 4)
let nuevaLongitud2 = capturarPieza(piezasCapturadas, "♕");
console.log("Nueva longitud tras capturar ♕:", nuevaLongitud2);
console.log("Array final:", piezasCapturadas);