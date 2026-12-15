// Kata 5.2: Mapa de Clasificación de Torneo
// Enunciado: Crea un Map asociando 'jugador' con 'puntos' y recupera los puntos con .get().

const clasificacion = new Map([
    ["Abel", 45],
    ["Magnus Carlsen", 42],
    ["Hikaru Nakamura", 38]
]);
// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

// Recuperamos los puntos pasando el nombre del jugador como clave en .get()
console.log("Puntos de Abel:", clasificacion.get("Abel"));
console.log("Puntos de Magnus:", clasificacion.get("Magnus Carlsen"));