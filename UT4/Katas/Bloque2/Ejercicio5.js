// Kata 2.5: Ordenar por ELO Descendente
// Enunciado: Ordena una lista de jugadores por ELO de mayor a menor sin mutar el array original.

function ordenarPorEloDescendente(jugadores){
    return jugadores.toSorted((a, b) => b.elo - a.elo);
}



// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

const jugadores = [
    { nombre: "Hikaru Nakamura", elo: 2794 },
    { nombre: "Gukesh Dommaraju", elo: 2763 },
    { nombre: "Magnus Carlsen", elo: 2830 },
    { nombre: "Fabiano Caruana", elo: 2803 }
];

// Llamada a tu función (ajusta el nombre si la llamas distinto)
const ordenados = ordenarPorEloDescendente(jugadores);

console.log("Ordenados por ELO (mayor a menor):", ordenados);
// Resultado esperado: Magnus (2830), Fabiano (2803), Hikaru (2794), Gukesh (2763)

console.log("Array original sin mutar (Hikaru sigue primero):", jugadores);