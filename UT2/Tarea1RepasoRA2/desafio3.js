const letras = ["a", "b", "c", "d", "e", "f", "g", "h"];

for (let fila = 8; fila >= 1; fila--) {
    for (let i = 0; i < letras.length; i++) {
        let columna = letras[i];
        let cordenada = `${columna}${fila}`;
        let esPar = (fila + i) % 2 === 0;
        let color = esPar ? "Blanco" : "Negro";
        console.log(`La casilla ${cordenada} es ${color}`);
    }
}
const partida = ["e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6", "Qxf7#", "d3"];

for (let movimiento of partida) {
    console.log(`Jugada: ${movimiento}`);

    if (movimiento.includes("#")) {
        console.log("Jaque Mate");
        break;
    }
}