// Crea un script que:
//
//     Pida al usuario cuántas jugadas desea registrar.
//     Use un bucle for para solicitar cada jugada (por ejemplo: "e4", "e5", "Cf3"...).
//     Las almacene en un array.
//     Muestre al final en consola:
//         Todas las jugadas registradas.
//         El número total de jugadas (length).
//         La primera y última jugada.
//     Después de registrar las jugadas, pregunta si el jugador quiere deshacer la última.
//     Si responde “sí”, usa .pop() y muestra el nuevo listado actualizado.

let numJugadas= Number(prompt("Introduce el numero de jugadas:"));
let jugadas= [];
for (let i = 0; i < numJugadas; i++) {
    jugadas.push(prompt("Introduce la jugada:"));
}

for (let i = 0; i < numJugadas; i++) {
    console.log(jugadas[i]);
}
console.log(jugadas.length);
console.log(jugadas[0]);
console.log(jugadas.length-1);
let borrarUltima=prompt("Deseas borrar la ultima?(si/no)")
if(borrarUltima.toLowerCase()==="si"){
    jugadas.pop();
}
console.log(jugadas);