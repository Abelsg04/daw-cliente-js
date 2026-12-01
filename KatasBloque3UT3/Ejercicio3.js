// Ejercicio 3: Controlador de Tiempo Consumido con Incremento Fischer (Date.now) [2,0 Puntos]

// En el ritmo Fischer (ej. Blitz 3 min + 2 seg de incremento), cada vez que el jugador pulsa su reloj se calcula el tiempo
// transcurrido en la jugada, se descuenta de su tiempo restante y se le añaden los segundos de incremento.

// Crea la función procesarJugadaFischer(timestampInicioMs, tiempoRestanteSeg, incrementoSeg) que:
// 1. Obtenga el timestamp actual de finalización con Date.now().
// 2. Calcule los segundos consumidos de reflexión (redondeando hacia abajo con Math.floor()).
// 3. Calcule el nuevo tiempo restante: tiempoRestanteSeg - segundosConsumidos + incrementoSeg.
// 4. Devuelva un objeto con la estructura: { nuevoTiempoSeg: number, caidaBandera: boolean } (donde caidaBandera es
// true si el nuevo tiempo es ≤ 0).

function procesarJugadaFischer(timestampInicioMs, tiempoRestanteSeg, incrementoSeg){
    let momentoActual = Date.now();
    let tiempoConsumido = Math.floor(momentoActual-timestampInicioMs)/1000;
    tiempoRestanteSeg = tiempoRestanteSeg -tiempoConsumido + incrementoSeg;
    let caidaBandera=false
    if(tiempoRestanteSeg<=0){
        caidaBandera=true;
    }
    return {TiempoRestante: tiempoRestanteSeg,CaidaBandera:caidaBandera};
}
const inicio = Date.now() - 5000;

console.log(procesarJugadaFischer(inicio, 180, 2));