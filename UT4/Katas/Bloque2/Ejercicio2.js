// Kata 2.2: Filtrar Jugadores Titulados
// Enunciado: Filtra los jugadores que tengan un ELO superior o igual a 2500.
function obtenerEloAlto(jugadores) {
    return jugadores.filter(jugadores => jugadores.elo >= 2500);
}



const jugadores = [
    { nombre: "Magnus Carlsen", elo: 2830 },
    { nombre: "Hikaru Nakamura", elo: 2294 },
    { nombre: "Fabiano Caruana", elo: 2803 },
    { nombre: "Gukesh Dommaraju", elo: 2763 }
];

console.log("Elo igual o superior a 2500:", obtenerEloAlto(jugadores));