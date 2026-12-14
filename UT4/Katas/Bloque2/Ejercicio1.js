// Kata 2.1: Mapear Lista de Nombres
// Enunciado: Dado un array de objetos jugador { nombre, elo }, devuelve un array solo con los nombres en mayúsculas.


function obtenerNombresMayusculas(jugadores){
    return jugadores.map(jugador => {
        return {
            nombre: jugador.nombre.toUpperCase(),
            elo: jugador.elo
        };
    });
}


// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

const jugadores = [
    { nombre: "Magnus Carlsen", elo: 2830 },
    { nombre: "Hikaru Nakamura", elo: 2794 },
    { nombre: "Fabiano Caruana", elo: 2803 },
    { nombre: "Gukesh Dommaraju", elo: 2763 }
];

// Llamada a tu función (ajusta el nombre si la has llamado distinto)
console.log("Nombres en mayúsculas:", obtenerNombresMayusculas(jugadores));
// Resultado esperado: ["MAGNUS CARLSEN", "HIKARU NAKAMURA", "FABIANO CARUANA", "GUKESH DOMMARAJU"]