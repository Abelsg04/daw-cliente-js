// Kata 3: Persistencia de Estado de Tablero FEN con JSON [2,0 Puntos]

// Crea la función guardarPartidaActiva(partidaObj) para persistir partidas completas en localStorage:
// • Serialización Estructurada: Recibe un objeto con las propiedades idPartida, fen y movimientos. Convierte el objeto completo a
// cadena texto mediante JSON.stringify() y guárdalo bajo la clave 'partida_guardada' envuelto en un bloque try...catch.
// • Recuperación y Des-serialización: Crea la función complementaria cargarPartidaActiva() que lea la clave
// 'partida_guardada' y la convierta de nuevo a objeto JS mediante JSON.parse().
// • Retorno: guardarPartidaActiva devuelve true si se guardó con éxito, y cargarPartidaActiva devuelve el objeto de partida deserializado o null si no
// existía.

function guardarPartidaActiva(partidaObj) {
    try {
        let partidaString = JSON.stringify(partidaObj);
        localStorage.setItem('partida_guardada', partidaString);
        return true;
    } catch (error) {
        return false;
    }
}

function cargarPartidaActiva() {
    let partidaString = localStorage.getItem('partida_guardada');

    if (partidaString === null) {
        return null;
    }

    try {
        return JSON.parse(partidaString);
    } catch (error) {
        return null;
    }
}
let miPartida = {
    idPartida: 105,
    fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR",
    movimientos: ["e4"]
};
console.log(guardarPartidaActiva(miPartida));
console.log(cargarPartidaActiva());