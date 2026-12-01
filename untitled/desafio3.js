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
