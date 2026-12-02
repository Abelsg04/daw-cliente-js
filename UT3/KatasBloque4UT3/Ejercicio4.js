// Kata 4: Confirmación de Abandonar Partida (confirm & location.replace) [2,0 Puntos]

// Crea la función confirmarAbandonoPartida(urlLobby) que gestione la salida de un jugador:
// • Diálogo de Confirmación: Muestra un window.confirm('¿Estás seguro de que deseas abandonar la partida? Perderás ELO.').
// • Acción de Salida: Si el usuario acepta (true), ejecuta window.location.replace(urlLobby) para redirigir al lobby
// sin guardar la partida interrumpida en el historial de navegación.
// • Retorno: Devuelve el booleano resultante de la confirmación.


function confirmarAbandonoPartida(urlLobby){
    let confirmacion = window.confirm('¿Estás seguro de que deseas abandonar la partida? Perderás ELO.')
    if (confirmacion){
        window.location.replace(urlLobby)
    }
    return confirmacion
}

console.log(confirmarAbandonoPartida('https://x.com/home'))