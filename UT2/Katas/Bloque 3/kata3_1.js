const enJaque = true;
const movimientos = 50;
const estadoElemento = document.getElementById("status-display");
let mensajeEstado = "";
if (movimientos >= 50) {
    mensajeEstado = "Tablas reclamables (regla 50 movimientos)";
} else if (enJaque === true) {
    mensajeEstado = "¡Atención! El rey está en jaque";
} else {
    mensajeEstado = "Partida en curso normal";
}
console.log(`Estado actual: ${mensajeEstado}`);
if (estadoElemento) {
    estadoElemento.textContent = mensajeEstado;
}
