// Kata 1.5: Contar Piezas en Fila
// Enunciado: Dada una fila de tablero (array 8), cuenta cuántas piezas (distintas de '.') existen.
let array = [".","3",".","1",".",".","2","."];
let cont = 0;
for (let i = 0; i < array.length; i++) {
    if(array[i] !== "."){
        cont++;
    }
}
console.log(cont);