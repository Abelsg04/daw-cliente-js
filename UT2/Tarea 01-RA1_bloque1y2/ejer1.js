// EJERCICIOS DE CLASE: INTEGRACIÓN BLOQUES 01 Y 02
// (RA3)

// Ejercicio 1: Sanitizador de Datos de Torneo y Cálculo de Performance FIDE

// • 1. Saneamiento de Cadena (String): Elimina los espacios de los extremos con trim(). Extrae el nombre del torneo
// (entre 'TORNEO:' y el primer signo '|'), límpialo de espacios y conviértelo totalmente a mayúsculas con toUpperCase().

const entrada = " TORNEO: FIDE Madrid Masters 2026 | PUNTOS: 4.5/6 | ELO_MEDIO: 2150.80 ";

function procesarResumenTorneo(cadenaEntrada){
let salida = cadenaEntrada.trim();
let datosEntrada = cadenaEntrada.split("|");

}