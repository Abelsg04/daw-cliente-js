// Kata 3.5: Callback de Procesamiento de Partida
// Enunciado: Escribe una función procesarPartidas(partidas, callback) que aplique la función a cada partida.

function procesarPartidas(partidas, callback) {
    return partidas.map(partida => callback(partida));
}

// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

const partidas = [
    { blancas: "Magnus", negras: "Hikaru", resultado: "1-0" },
    { blancas: "Fabiano", negras: "Gukesh", resultado: "1/2-1/2" },
    { blancas: "Alireza", negras: "Nepo", resultado: "0-1" }
];

// 1. Pasando una función con nombre como callback
function mostrarResumen(partida) {
    console.log(`${partida.blancas} vs ${partida.negras} -> Resultado: ${partida.resultado}`);
}

console.log("--- Prueba 1: Mostrar resumen ---");
procesarPartidas(partidas, mostrarResumen);

// 2. Pasando una función flecha directamente como callback
console.log("--- Prueba 2: Solo ganadores ---");
procesarPartidas(partidas, (p) => {
    if (p.resultado === "1-0") console.log("Ganan blancas:", p.blancas);
    else if (p.resultado === "0-1") console.log("Ganan negras:", p.negras);
    else console.log("Tablas entre", p.blancas, "y", p.negras);
});