/**
 * DWEC (0612) - MÓDULO DE DESARROLLO WEB EN ENTORNO CLIENTE
 * UNIDAD DIDÁCTICA 4 / RA4: ESTRUCTURAS DEFINIDAS POR EL USUARIO EN ES6+
 *
 * EXAMEN PRÁCTICO PRESENCIAL (V2): SISTEMA DE EMPAREJAMIENTO SUIZO Y ARCHIVO PGN
 *
 * ============================================================================
 * INSTRUCCIONES DE EXAMEN (CALIFICACIÓN: 10,0 PUNTOS - 90 MINUTOS):
 * 1. Complete el cuerpo de todas las funciones y clases en este archivo.
 * 2. NO MODIFIQUE nombres de funciones, clases, métodos ni parámetros.
 * 3. PROHIBIDO usar 'var' o '==' (emplee exclusivamente 'const', 'let', '===').
 * 4. PROHIBIDO mutar los arrays u objetos recibidos por parámetro.
 * 5. Ejecute 'node app-examen-ra4-v2.js' para comprobar los resultados en consola.
 *    (NO borre el bloque final de comprobación).
 * ============================================================================
 */

/**
 * EJERCICIO 1 (2,0 Ptos): Tabla Cruzada de Torneo (Arrays 2D e Inmutabilidad)
 *
 * Genera una matriz cuadrada (numJugadores x numJugadores) de resultados cruzados:
 * - Diagonal principal (fila === col) con 'X'; resto de casillas inicialmente a null.
 * - Cada partida { blancoId, negroId, resultado } ('1-0', '0-1', '1/2-1/2') registra
 *   la puntuación numérica (1, 0 o 0.5) para ambos jugadores en sus posiciones cruzadas.
 * - Restricción evaluable: las filas no pueden compartir referencias en memoria.
 * - Valide entradas y rangos lanzando TypeError o RangeError según corresponda.
 *
 * @param {Array<Object>} resultadosArray
 * @param {number} [numJugadores=4]
 * @returns {Array<Array<string|number|null>>}
 */
function generarTablaCruzada(resultadosArray, numJugadores = 4) {
    // TODO: Implementar tabla cruzada 2D sin referencias compartidas
    if(!Array.isArray(resultadosArray)||!Number.isInteger(resultadosArray)|| numJugadores<2){
        throw TypeError("Datos incorrectos")
    }
    // const tabla = Array.form({length: numJugadores},())      --Comento para que no de error

    return [];
}

/**
 * EJERCICIO 2 (2,0 Ptos): Clasificación Suiza y Desempates (Enfoque Funcional)
 *
 * Procesa actas { ronda, blancas, negras, resultado, anulada } y devuelve la
 * clasificación ordenada:
 * - Excluye actas anuladas o anteriores a rondaMinima.
 * - Consolida por jugador { jugador, puntos, victorias, partidas } normalizando
 *   el nombre en mayúsculas y sin espacios laterales.
 * - Ordena por puntos (desc), victorias (desc) y nombre (asc).
 * - Restricción evaluable: PROHIBIDO usar bucles imperativos (for, while, do...while, forEach).
 *
 * @param {Array<Object>} actasPartidas
 * @param {number} [rondaMinima=1]
 * @returns {Array<Object>}
 */
function calcularClasificacionTorneo(actasPartidas, rondaMinima = 1) {
    // TODO: Implementar con programación funcional pura
    if(!Array.isArray(actasPartidas)||!Number.isInteger(rondaMinima)|| rondaMinima<1){
        throw TypeError("Datos incorrectos")
    }
    let resumenJugador = actasPartidas.filter(acta =>!acta.anulada || acta.ronda>=rondaMinima).reduce((acta, acum) =>{
        const blancas = acta.blancas.trim().toUpperCase();
        const negras = acta.blancas.trim().toUpperCase();
        if(!acum[blancas]){
            acum[blancas] = {jugador: acta, puntos:0,victorias:0,partidas:0};
        }
        if(!acum[negras]){
            acum[negras] = {jugador: acta, puntos:0,victorias:0,partidas:0};
        }
        acum[blancas].partidas+=1;
        acum[negras].partidas+=1;
        if(acta.resultado==="1-0"){
            acum[blancas].puntos++;
            acum[blancas].victorias++;
        }else if(acta.resultado==="0-1"){
            acum[negras].puntos++;
            acum[negras].victorias++;
        }else if(acta.resultado=== "1/2-1/2"){
            acum[blancas].puntos+=0.5;
            acum[negras].puntos+=0.5;
        }
        return acum;
    },{});

    return Object.values(resumenJugador).sort((a, b) => a.jugador - b.jugador);
    // return Object.values(resumenJugador).sort((a, b) => {
    //     if (b.puntos - a.puntos)return b.puntos- a.puntos
    //     if(b.victorias - a.victorias)return b.victorias - a.victorias;
    //     else return b.victorias - a.victorias;
    // }
    //
    // });

}

/**
 * EJERCICIO 3 (2,0 Ptos): Historial de Posiciones FEN (Closure)
 *
 * Crea un gestor de historial con estado privado encapsulado en un closure:
 * - Valida fenInicial (string no vacío) y limiteHistorial (entero >= 2).
 * - registrarPosicion(fen): añade una posición respetando el límite máximo; si se
 *   había retrocedido, descarta las posiciones posteriores antes de insertar.
 * - retroceder() y avanzar(): mueven el puntero dentro del historial y devuelven la FEN actual.
 * - obtenerEstado(): devuelve { actual, indice, total, historial } protegiendo el
 *   historial interno frente a modificaciones externas.
 *
 * @param {string} fenInicial
 * @param {number} [limiteHistorial=5]
 * @returns {Object}
 */
function crearHistorialFEN(fenInicial, limiteHistorial = 5) {
    // TODO: Implementar closure con estado privado
    return {
        registrarPosicion(fen) { return 0; },
        retroceder() { return ''; },
        avanzar() { return ''; },
        obtenerEstado() { return { actual: '', indice: 0, total: 0, historial: [] }; }
    };
}

/**
 * EJERCICIO 4 (2,0 Ptos): Jerarquía de Modalidades de Torneo (POO ES6+)
 *
 * - ModalidadTorneo: clase base no instanciable directamente. Guarda codigo
 *   (normalizado en mayúsculas) y nombre (validados como strings no vacíos).
 *   Define calcularRondas(numParticipantes) para que las subclases lo implementen.
 * - TorneoSuizo extends ModalidadTorneo: recibe rondasMinimas (entero >= 3, por defecto 5).
 *   Calcula el máximo entre rondasMinimas y ceil(log2(numParticipantes)).
 * - TorneoRoundRobin extends ModalidadTorneo: recibe dobleVuelta (boolean, por defecto false).
 *   Calcula (n - 1) si n es par o n si es impar, y lo duplica si dobleVuelta es true.
 */
class ModalidadTorneo {
    constructor(codigo, nombre) {
        // TODO: Validar e impedir instanciación directa de ModalidadTorneo
        if(typeof codigo !== 'string' || typeof nombre!== 'string' || codigo.trim() === '' || nombre.trim() === '') {
            throw TypeError("Error de variables")
        }
        this.codigo = codigo.trim().toLowerCase();
        this.nombre = nombre.trim();
    }

    calcularRondas(numParticipantes) {
        throw new Error('Método no implementado en la clase base.');
    }
}

class TorneoSuizo extends ModalidadTorneo {
    constructor(codigo, nombre, rondasMinimas = 5) {
        super(codigo, nombre);
        if(!Number.isInteger(rondasMinimas)||rondasMinimas<=2){
            throw RangeError("Datos incorrectos")
        }
        this.rondasMinimas = rondasMinimas
        // TODO: Inicializar y validar rondasMinimas
    }

    calcularRondas(numParticipantes) {
        // TODO: Implementar cálculo de rondas suizo
        if(!Number.isInteger(numParticipantes)|| numParticipantes < 2){
            throw RangeError("Datos incorrectos")
        }
        return Math.max(this.rondasMinimas, Math.ceil(Math.log2(numParticipantes)));
    }
}

class TorneoRoundRobin extends ModalidadTorneo {
    constructor(codigo, nombre, dobleVuelta = false) {
        super(codigo, nombre);
        if(typeof dobleVuelta !== 'boolean'){
            throw RangeError("Datos incorrectos")
        }
        this.dobleVuelta = dobleVuelta;
        // TODO: Inicializar dobleVuelta
    }

    calcularRondas(numParticipantes) {
        // TODO: Implementar cálculo de rondas round-robin
        let resultado=numParticipantes;
        if(!Number.isInteger(numParticipantes)|| numParticipantes < 2){
            throw RangeError("Datos incorrectos")
        }
        if(numParticipantes %2 ===0){
            resultado= numParticipantes-1;
        }
        if(this.dobleVuelta){
            resultado*=2;
        }
        return resultado;
    }
}

/**
 * EJERCICIO 5 (2,0 Ptos): Índice de Aperturas ECO (Map y Set)
 *
 * Gestiona un archivo de aperturas empleando Map y Set para evitar duplicados:
 * - registrarPartida(eco, variante, jugadorId): normaliza eco a mayúsculas; valida
 *   strings no vacíos y registra variante y jugador sin duplicados para ese código ECO.
 * - obtenerVariantes(eco): devuelve un Array ordenado alfabéticamente ([] si no existe).
 * - contarJugadoresUnicos(eco): devuelve el número de jugadores distintos (0 si no existe).
 * - obtenerResumenGlobal(): devuelve Array ordenado por eco con
 *   { eco, totalVariantes, jugadoresUnicos }.
 */
class ArchivoAperturasECO {
    constructor() {
        // TODO: Inicializar colecciones Map y Set
        this._indi = new Map();
    }

    registrarPartida(eco, variante, jugadorId) {
        // TODO: Validar y registrar
        if(typeof eco !== 'string' || typeof variante!== 'string' || typeof jugadorId !== 'string'||eco.trim() === '' ||variante.trim() === '' ||jugadorId.trim() === ''){
            throw TypeError("Datos incorrectos")
        }
        const ecoNormalizado=eco.trim().toUpperCase();
        const varianteNormalizada= variante.trim();
        const jugadorIDNormalizado = jugadorId.trim();
        if(!this._indi.has(ecoNormalizado)){
            this._indi.set(ecoNormalizado, {variantes: new Set(), jugadores: new Set()});
        }
        const reg = this._indi.get(ecoNormalizado);
        reg.variantes.add(varianteNormalizada);
        reg.jugadores.add(jugadorIDNormalizado);

    }

    obtenerVariantes(eco) {
        if(typeof eco !== 'string' || eco.trim() === ''){
            return [];
        }
        const reg=this._indi.get(eco.trim().toUpperCase());
        if(!reg){
            return [];
        }
        return [...reg.variantes].sort((a,b) => a.localeCompare(b));
    }

    contarJugadoresUnicos(eco) {
        if(typeof eco !== 'string' || eco.trim() === ''){
            return 0;
        }
        const reg = this._indi.get(eco.trim().toUpperCase());
        return reg ? reg.jugadores.size : 0;
    }

    obtenerResumenGlobal() {
        return [];
    }
}

// ============================================================================
// BLOQUE DE COMPROBACIÓN POR CONSOLA (NO MODIFICAR)
// Ejecuta 'node app-examen-ra4-v2.js' para ver la salida de cada ejercicio
// ============================================================================
console.log('=== EJECUTANDO PRUEBAS DE EXAMEN RA4 V2 (AJEDREZ) ===');

console.log('\n--- EJERCICIO 1: generarTablaCruzada ---');
try {
    const tabla = generarTablaCruzada([
        { blancoId: 0, negroId: 1, resultado: '1-0' },
        { blancoId: 2, negroId: 3, resultado: '1/2-1/2' }
    ], 4);
    console.table(tabla);
} catch (err) {
    console.error('Error en Ejercicio 1:', err.message);
}

console.log('\n--- EJERCICIO 2: calcularClasificacionTorneo ---');
try {
    const actas = [
        { ronda: 1, blancas: ' carlsen ', negras: 'nakamura', resultado: '1-0', anulada: false },
        { ronda: 2, blancas: 'nakamura', negras: 'carlsen', resultado: '1/2-1/2', anulada: false },
        { ronda: 2, blancas: 'firouzja', negras: 'ding', resultado: '1-0', anulada: true },
        { ronda: 1, blancas: 'ding', negras: 'caruana', resultado: '0-1', anulada: false }
    ];
    console.table(calcularClasificacionTorneo(actas, 1));
} catch (err) {
    console.error('Error en Ejercicio 2:', err.message);
}

console.log('\n--- EJERCICIO 3: crearHistorialFEN ---');
try {
    const hist = crearHistorialFEN('FEN_0', 3);
    hist.registrarPosicion('FEN_1');
    hist.registrarPosicion('FEN_2');
    console.log('Al retroceder:', hist.retroceder());
    hist.registrarPosicion('FEN_2B');
    console.log('Estado tras ramificar:', hist.obtenerEstado());
    hist.registrarPosicion('FEN_3');
    console.log('Estado tras superar límite (3):', hist.obtenerEstado());
} catch (err) {
    console.error('Error en Ejercicio 3:', err.message);
}

console.log('\n--- EJERCICIO 4: Modalidades de Torneo (POO) ---');
try {
    let abstractaProtegida = false;
    try {
        new ModalidadTorneo('ABS', 'Base');
    } catch (e) {
        abstractaProtegida = true;
    }
    console.log('Clase base protegida contra instanciación:', abstractaProtegida);
    const suizo = new TorneoSuizo('sui-1', 'Open Madrid', 5);
    const rr = new TorneoRoundRobin('rr-1', 'Candidatos', true);
    console.log(`${suizo.codigo} (${suizo.nombre}) -> 64 jugadores: ${suizo.calcularRondas(64)} rondas | 8 jugadores: ${suizo.calcularRondas(8)} rondas`);
    console.log(`${rr.codigo} (${rr.nombre}) -> 8 jugadores (doble): ${rr.calcularRondas(8)} rondas | 5 jugadores (doble): ${rr.calcularRondas(5)} rondas`);
} catch (err) {
    console.error('Error en Ejercicio 4:', err.message);
}

console.log('\n--- EJERCICIO 5: ArchivoAperturasECO (Map y Set) ---');
try {
    const eco = new ArchivoAperturasECO();
    eco.registrarPartida('c65', 'Berlinesa', 'FIDE-1');
    eco.registrarPartida('C65', 'Berlinesa', 'FIDE-1');
    eco.registrarPartida('C65', 'Defensa Steinitz', 'FIDE-2');
    eco.registrarPartida('B90', 'Najdorf', 'FIDE-3');
    console.log('Variantes C65:', eco.obtenerVariantes('c65'));
    console.log('Jugadores únicos C65:', eco.contarJugadoresUnicos('C65'));
    console.log('Resumen global:');
    console.table(eco.obtenerResumenGlobal());
} catch (err) {
    console.error('Error en Ejercicio 5:', err.message);
}

console.log('\n=== FIN DE COMPROBACIÓN EXAMEN RA4 V2 ===');
