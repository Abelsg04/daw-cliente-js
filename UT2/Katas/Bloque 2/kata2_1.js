const PEON = 1, CABALLO = 3,ALFIL = 3, TORRE = 5, DAMA = 9;
let puntosBlancas =0;
let puntosNegras =0;

// Capturas acumuladas Blancas (Dama + 2 Peones)
puntosBlancas += DAMA;
puntosNegras += PEON * 2;

// Capturas acumuladas Negras (Torre + Caballo)
puntosNegras += TORRE + CABALLO;

const ventaja = puntosBlancas - puntosNegras;
console.log(`Puntuación Blancas: ${puntosBlancas} pts | Puntuación Negras: ${puntosNegras} pts`);
console.log(`Diferencia de ventaja material: ${ventaja} pts a favor de las Blancas.`);
