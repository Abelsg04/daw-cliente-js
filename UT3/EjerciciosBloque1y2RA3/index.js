//Ejercicio 1: Sanitizador de Datos de Torneo y Cálculo de Performance FIDE
// Escenario: En la plataforma de ajedrez web recibimos cadenas con resúmenes de torneos introducidas por los usuarios.
// A menudo contienen espacios accidentales, mezclas de mayúsculas/minúsculas y números en formato texto que
// debemos validar e interpretar.
// Crea la función procesarResumenTorneo(cadenaEntrada) que procese una cadena con la siguiente estructura:
// const entrada = " TORNEO: FIDE Madrid Masters 2026 | PUNTOS: 4.5/6 | ELO_MEDIO: 2150.80 ";

const entrada = " TORNEO: FIDE Madrid Masters 2026 | PUNTOS: 4.5/6 | ELO_MEDIO: 2150.80 ";
function procesarResumenTorneo(cadenaEntrada) {

    //  1. Saneamiento de Cadena (String): Elimina los espacios de los extremos con trim(). Extrae el nombre del torneo
    // (entre 'TORNEO:' y el primer signo '|'), límpialo de espacios y conviértelo totalmente a mayúsculas con toUpperCase().

    let cadenaLimpia = cadenaEntrada.trim();
    let inicioTorneo = cadenaLimpia.indexOf("TORNEO:") + 7;
    let finTorneo = cadenaLimpia.indexOf("|");
    let nombreTorneo = cadenaLimpia.slice(inicioTorneo, finTorneo).trim().toUpperCase();

    //2. Extracción y Despiece de Puntos (String & Number): Localiza la subcadena de puntos (ej. "4.5/6") desglosándola
    // mediante split('/'). Parsea los puntos ganados con Number.parseFloat() y el total de partidas con Number.parseInt().

    let inicioPuntos = cadenaLimpia.indexOf("PUNTOS:") + 7;
    let finPuntos = cadenaLimpia.indexOf("|", inicioPuntos);
    let cadenaPuntos = cadenaLimpia.slice(inicioPuntos, finPuntos).trim();

    let arrayPuntos = cadenaPuntos.split("/");
    let puntos = Number.parseFloat(arrayPuntos[0]);
    let totalPartidas = Number.parseInt(arrayPuntos[1]);

    //  3. Validación de ELO Medio (Number): Extrae el valor de ELO medio ("2150.80"), conviértelo a número flotante y
    // verifica estrictamente que sea un valor numérico válido utilizando !Number.isNaN() y Number.isFinite().

    let inicioElo = cadenaLimpia.indexOf("ELO_MEDIO:") + 10;
    let cadenaElo = cadenaLimpia.slice(inicioElo).trim();
    let eloMedio = Number.parseFloat(cadenaElo);

    if (!Number.isNaN(eloMedio) && Number.isFinite(eloMedio)) {
        //  4. Cálculo Matemático de Performance FIDE (Math):
        // a) Calcula la tasa de victoria $P = \text{puntos} / \text{totalPartidas}$.
        let P = puntos / totalPartidas;
        // b) Calcula el ajuste de rating FIDE $d_p = \text{Math.round}(400 \times \text{Math.log10}(P / (1 - P)))$.
        let dp = Math.round(400 * Math.log10(P / (1 - P)));
        // c) Determina la Performance final: $\text{Performance} = \text{Math.round}(\text{eloMedio} + d_p)$.
        let performance = Math.round(eloMedio + dp);
        // 5. Salida Formateada (String + toFixed): Devuelve una cadena con Template Literals que incluya el porcentaje de
        // victoria formateado a 1 decimal mediante .toFixed(1):
        let porcentajeVictoria = (P * 100).toFixed(1);

        return `TORNEO: ${nombreTorneo} | Rendimiento: ${porcentajeVictoria}% | Performance Rating: ${performance} ELO`;
    }
}
console.log(procesarResumenTorneo(entrada))

//Ejercicio 2: Analizador FEN y Generador de Casilla de Ataque Aleatoria
// Escenario: Un módulo de entrenamiento para bot de ajedrez recibe la cadena FEN inicial de una apertura y debe
// desglosar las piezas de la primera fila para seleccionar una casilla objetivo al azar con su probabilidad porcentual.
// Crea la función analizarFENVilaAleatoria(cadenaFEN) para la posición:
// const fenPrueba = "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3";
const fenPrueba = "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3";
function analizarFENFilaAleatoria(cadenaFEN) {
    // 1. Extracción de Disposición (String): Corta la cadena FEN con slice() e indexOf(' ') para conservar únicamente el
    // primer campo con la posición del tablero ("r1bqkbnr/pppp1ppp/.../RNBQKB1R").
    let posicionEspacio = cadenaFEN.indexOf(' ');
    let posicionTablero = cadenaFEN.slice(0, posicionEspacio);

    // 2. Despiece por Filas (String & Array): Separa las 8 filas del tablero con split('/') y extrae la fila 1 de piezas blancas
    // (índice 7, cadena "RNBQKB1R").
    let filas = posicionTablero.split('/');
    let fila1Blancas = filas[7];

    // 3. Conteo de Piezas Blancas (String): Bucle o método de reemplazo/conteo para determinar cuántas piezas en
    // mayúscula (excluyendo números) existen en la fila 1.
    let contadorPiezas = 0;
    for (let i = 0; i < fila1Blancas.length; i++) {
        let caracter = fila1Blancas[i];
        if (caracter >= 'A' && caracter <= 'Z') {
            contadorPiezas++;
        }
    }

    // 4. Selección de Columna Aleatoria (Math.random & Math.floor): Genera un número entero aleatorio para la columna
    // entre 0 y 7 usando Math.floor(Math.random() * 8).
    let indiceColumna = Math.floor(Math.random() * 8);

    // 5. Conversión de Columna a Letra (String.fromCharCode): Convierte el entero (0 a 7) en su letra algebraica ('a' a 'h')
    // usando String.fromCharCode(97 + colIndex).
    let letraColumna = String.fromCharCode(97 + indiceColumna);

    // 6. Cálculo de Probabilidad y Retorno (Number / toFixed): Calcula la probabilidad de seleccionar esa columna ((1 / 8) *
    // 100), dale formato de 2 decimales con .toFixed(2) y devuelve un objeto con:
    // { fila1: "RNBQKB1R", casillaSeleccionada: "e1", probabilidad: "12.50%" }
    let probabilidadSeleccion = ((1 / 8) * 100).toFixed(2);

    return {
        fila1: fila1Blancas,
        casillaSeleccionada: letraColumna + "1",
        probabilidad: probabilidadSeleccion + "%"
    };

}
console.log(analizarFENFilaAleatoria(fenPrueba));