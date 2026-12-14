// Kata 1.3: Matriz de Tablero Vacío
// Enunciado: Genera una matriz 8x8 llena de puntos '.' representando un tablero vacío.

let tablero = Array.from({ length: 8 }, () => Array(8).fill('.'));
console.log("Array inicial:", tablero);