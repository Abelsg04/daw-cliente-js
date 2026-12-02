const COLUMNAS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
for (let fila = 8; fila >= 1; fila--) {
    for (let colIndex = 0; colIndex < COLUMNAS.length; colIndex++) {
        const columna = COLUMNAS[colIndex];
        const coordenada = `${columna}${fila}`;
        const esClara = (fila + colIndex) % 2 === 0;
        const tipoCasilla = esClara ? 'Clara' : 'Oscura';
// console.log(`Casilla ${coordenada} -> ${tipoCasilla}`);
    }
}
console.log('Recorrido completo de las 64 casillas del tablero finalizado.');
