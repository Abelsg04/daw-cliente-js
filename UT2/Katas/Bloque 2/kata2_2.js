let numeroJugada =7;
const esTurnoBlancas = (numeroJugada % 2 !== 0);

console.log(`Número de jugada actual: ${numeroJugada}`);
console.log(`¿Es turno de las Blancas (♔)?: ${esTurnoBlancas}`);
const puntosBlancas = 11;
const puntosNegras = 8;
const ventajaClara = (puntosBlancas - puntosNegras) >= 3;
console.log(`¿Tienen las Blancas ventaja clara (>= 3 pts)?: ${ventajaClara}`);