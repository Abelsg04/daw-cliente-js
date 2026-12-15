// Kata 3.2: Parámetro por Defecto
// Enunciado: Crea una función formatearJugada(san, numero = 1) que devuelva '1. e4'.


function formatearJugada(san,numero=1){
    return `${numero}. ${san}`;
}


// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

const jugadaEjemplo = "e4";

// 1. Usando el parámetro por defecto (numero = 1) -> Resultado esperado: "1. e4"
console.log("Con parámetro por defecto:", formatearJugada(jugadaEjemplo));

// 2. Pasando un número de jugada explícito -> Resultado esperado: "12. Nf3"
console.log("Con número de jugada:", formatearJugada("Nf3", 12));