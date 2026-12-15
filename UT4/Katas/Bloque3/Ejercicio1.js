// Kata 3.1: Flecha de Evaluación
// Enunciado: Crea una función flecha que calcule la diferencia de ELO entre dos jugadores.


let diferenciaElo = (jugador1,jugador2)=> Math.abs(jugador1.elo-jugador2.elo);

const jugadores = [
    { nombre: "Hikaru Nakamura", elo: 2794 },
    { nombre: "Gukesh Dommaraju", elo: 2763 },
    { nombre: "Magnus Carlsen", elo: 2830 },
    { nombre: "Fabiano Caruana", elo: 2803 }
];
console.log("Diferencia Hikaru vs Gukesh:", diferenciaElo(jugadores[0], jugadores[1])); // 31
console.log("Diferencia Gukesh vs Magnus:", diferenciaElo(jugadores[1], jugadores[2])); // 67