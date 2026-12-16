// Crea un programa que:
//
//     Pida cuántos jugadores hay.
//     Solicite sus nombres y puntuaciones (usando dos arrays).
//     Ordene los jugadores por puntuación de mayor a menor.
//     Muestre en consola la clasificación completa:

let numJugadores = Number(prompt("Introduce el numero de jugadores"));
let nombres=[];
let puntuaciones=[];
for(let i = 0; i < numJugadores; i++){
    nombres.push(prompt("Introduce el nombre del jugador"));
    puntuaciones.push(Number(prompt("Introduce los puntos del jugador")));
}
const clasificacion =nombres.map((nombre,i) => ({nombre: nombre,puntos:puntuaciones[i]})).sort((a, b) => b.puntos-a.puntos);

console.log("=== CLASIFICACIÓN DEL TORNEO ===");
clasificacion.forEach((jugador, i) => {
    console.log(`${i + 1}. ${jugador.nombre} - ${jugador.puntos} puntos`);
});