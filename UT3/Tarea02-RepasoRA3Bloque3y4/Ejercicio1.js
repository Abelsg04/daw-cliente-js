// Ejercicio 1: Reloj de Sala Blitz con Incremento Fischer (Date + setInterval/clearInterval)
// Desarrolla la función crearRelojAjedrezBlitz(tiempoInicialSeg, incrementoSeg, callbackActualizar, callbackFin).
// • Sincronización de Tiempo Real (Date.now()): Al iniciar el turno, registra la marca de tiempo de inicio tInicio = Date.now().
// • Ticker Asíncrono (setInterval): Configura un temporizador con intervalo de 100ms que calcule en cada pulso el tiempo
// consumido real tConsumido = Math.floor((Date.now() - tInicio) / 1000) y determine los segundos restantes segRestantes =
//     tiempoInicialSeg - tConsumido.
// • Formateo Digital (Date / padStart): Formatea los segundos restantes a la cadena digital 'MM:SS' asegurando 2 dígitos en
// minutos y segundos mediante String().padStart(2, '0').
// • Finalización (clearInterval): Si segRestantes <= 0, detén inmediatamente el reloj con clearInterval() e invoca
// callbackFin('¡Caída de Bandera!').
// • Función de Cierre de Turno: La función debe retornar un objeto con el método detenerYSumarIncremento() que detenga
// el intervalo activo, sume el incrementoSeg al tiempo restante y devuelva la nueva marca de tiempo formateada con new
// Date().toLocaleTimeString('es-ES')

function crearRelojAjedrezBlitz(tiempoInicialSeg, incrementoSeg, callbackActualizar, callbackFin) {
    const tInicio = Date.now();
    let tConsumido = 0;
    let segRestantes = tiempoInicialSeg;

    const formatearTiempo = (totalSegundos) => {
        const minutos = Math.floor(totalSegundos / 60);
        const segundos = totalSegundos % 60;
        return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
    };

    const intervalo = setInterval(() => {
        tConsumido = Math.floor((Date.now() - tInicio) / 1000);
        segRestantes = tiempoInicialSeg - tConsumido;

        if (segRestantes <= 0) {
            clearInterval(intervalo);
            callbackActualizar(formatearTiempo(0));
            callbackFin('¡Caída de Bandera!');
        } else {
            callbackActualizar(formatearTiempo(segRestantes));
        }
    }, 100);

    return {
        detenerYSumarIncremento: () => {
            clearInterval(intervalo);
            const nuevoTiempoRestante = segRestantes + incrementoSeg;
            return new Date().toLocaleTimeString('es-ES');
        }
    };
}

const reloj = crearRelojAjedrezBlitz(
    180,
    3,
    (tiempoTxt) => console.log(tiempoTxt),
    (mensaje) => console.warn(mensaje)
);

setTimeout(() => {
    const horaDetencion = reloj.detenerYSumarIncremento();
    console.log(horaDetencion);
}, 2500);