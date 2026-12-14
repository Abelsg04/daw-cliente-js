// Kata 1.4: Posicionar Pieza en Coordenadas
// Enunciado: Dada una matriz 8x8, coloca una pieza en la fila y columna indicadas.

let tablero = Array.from({length: 8},() => Array(8).fill(null));
tablero[0][3]= 'p';
console.log(tablero);