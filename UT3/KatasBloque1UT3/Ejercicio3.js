// Ejercicio 3: Sistema de Redondeo y Desempates de Torneo (Math.floor & Math.round) [2,0 Puntos]
// En los torneos suizos de ajedrez, las puntuaciones acumulan valores flotantes por victorias (1 pt), tablas (0.5 pt) y
// desempates Sonneborn-Berger con coeficientes fraccionarios. Crea la función
// procesarPuntuacionTorneo(puntuacionDecimal) que:
// • Puntos Netos Integros: Extrae los puntos enteros sin decimales mediante Math.floor().
// • Redondeo Comercial: Obtenga el valor redondeado al entero más cercano con Math.round().
// • Rondas Completas Requeridas: Calcula las rondas máximas completadas mediante Math.ceil().
// • Puntuación Oficial Formateada: Genera una cadena fija con exactamente 2 decimales usando .toFixed(2) (ej.
// "4.50").
// • Retorno: Devuelve un objeto con las 4 propiedades calculadas.

function procesarPuntuacionTorneo(puntuacionDecimal){
    let puntosNetosIntegros = Math.floor(puntuacionDecimal);
    let redondeoComercial = Math.round(puntuacionDecimal);
    let rondasCompletasRequeridas = Math.ceil(puntuacionDecimal);
    let puntuacionOficialFormateada = puntuacionDecimal.toFixed(2)
    return {puntosNetosIntegros, redondeoComercial, rondasCompletasRequeridas, puntuacionOficialFormateada}
}
let puntuacionDecimal = 12.921;
console.log(procesarPuntuacionTorneo(puntuacionDecimal))