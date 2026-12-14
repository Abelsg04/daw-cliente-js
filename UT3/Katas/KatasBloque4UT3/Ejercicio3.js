// Kata 3: Detector de Idioma y Estado de Conexión de Jugador (navigator) [2,0 Puntos]
// Crea la función verificarEstadoJugador() que consulte el estado del cliente mediante el objeto navigator:
// • Idioma del Cliente: Lee navigator.language.
// • Estado de Red: Lee el valor booleano de navigator.onLine.
// • Mensaje Personalizado: Si está online y el idioma comienza por 'es', devuelve 'Conectado en español
// (es-ES)'. Si está online en otro idioma, devuelve 'Connected in English (en-US)'. Si está offline, devuelve 'Sin
// conexión a red'.
// • Retorno: Devuelve un objeto con idioma, conectado y mensajeEstado.

function verificarEstadoJugador(){
    let idioma = navigator.language
    let estadoRed = navigator.onLine
    let mensaje;
    if(estadoRed && idioma.startsWith("es")) {
        mensaje ='Conectado en español'
    }else if(estadoRed){
        mensaje ='Connected in English'
    }else{
        mensaje ='Sin conexion a red'
    }
    return {Idioma: idioma,EstadoRed: estadoRed ,Mensaje: mensaje}
}
console.log(verificarEstadoJugador())