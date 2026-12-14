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
    let puntuacionOficialFormateada = puntuacionDecimal.toFixed(2);
    return {puntosNetosIntegros: puntosNetosIntegros, redondeoComercial: redondeoComercial ,rondasCompletasRequeridas: rondasCompletasRequeridas,puntuacionDecimal: puntuacionOficialFormateada};
}
// --- BATERÍA DE PRUEBAS PARA procesarPuntuacionTorneo ---

// 1. El ejemplo del enunciado (4.5 -> round sube a 5)
console.log("1. Tablas (.5):", procesarPuntuacionTorneo(4.5));
// Esperado: { puntosNetos: 4, redondeoComercial: 5, rondasCompletas: 5, puntuacionOficial: "4.50" }

// 2. Desempate Sonneborn-Berger bajo (4.25 -> round baja a 4, ceil sube a 5)
console.log("2. Decimal bajo (.25):", procesarPuntuacionTorneo(4.25));
// Esperado: { puntosNetos: 4, redondeoComercial: 4, rondasCompletas: 5, puntuacionOficial: "4.25" }

// 3. Desempate alto con varios decimales (6.789 -> toFixed redondea a "6.79")
console.log("3. Decimal alto (.789):", procesarPuntuacionTorneo(6.789));
// Esperado: { puntosNetos: 6, redondeoComercial: 7, rondasCompletas: 7, puntuacionOficial: "6.79" }

// 4. Número entero exacto (floor, round y ceil deben coincidir todos en 5)
console.log("4. Entero exacto (5):", procesarPuntuacionTorneo(5));
// Esperado: { puntosNetos: 5, redondeoComercial: 5, rondasCompletas: 5, puntuacionOficial: "5.00" }

// 5. Puntuación cero
console.log("5. Cero puntos (0):", procesarPuntuacionTorneo(0));
// Esperado: { puntosNetos: 0, redondeoComercial: 0, rondasCompletas: 0, puntuacionOficial: "0.00" }
