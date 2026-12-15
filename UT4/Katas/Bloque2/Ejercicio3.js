// Kata 2.3: Sumar Puntuación Total
// Enunciado: Calcula la suma total de puntos de un torneo usando reduce().

function sumaTotalPuntos(jugadores) {
    return jugadores.reduce((acc, jugador) => acc + jugador.puntos, 0);
}

const jugadores = [
    { nombre: "Magnus Carlsen", elo: 2830 , puntos: 3},
    { nombre: "Hikaru Nakamura", elo: 2294 , puntos: 2},
    { nombre: "Fabiano Caruana", elo: 2803 , puntos: 4},
    { nombre: "Gukesh Dommaraju", elo: 2763 , puntos: 1}
];

console.log("Elo igual o superior a 2500:", sumaTotalPuntos(jugadores));