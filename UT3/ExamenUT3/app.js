/**
 * DWEC (0612) - MÓDULO DE DESARROLLO WEB EN ENTORNO CLIENTE
 * UNIDAD DIDÁCTICA 3 / RA3: OBJETOS PREDEFINIDOS EN JAVASCRIPT (ES6+)
 *
 * EXAMEN DE EVALUACIÓN PRÁCTICA EN ORDENADOR (MODELO OFICIAL RA3)
 *
 * INSTRUCCIONES PARA EL ALUMNADO:
 * 1. NO MODIFIQUE las cabeceras, firmas de funciones ni nombres de parámetros.
 * 2. Respete ESTRICTAMENTE las claves de los objetos devueltos en las sentencias 'return'.
 * 3. Complete el código interno de cada función antes de la sentencia 'return'.
 * 4. Verifique la ejecución en tiempo real mediante la consola F12 o Node.js.
 */

/**
 * EJERCICIO 1 (RA3.a, RA3.b - Number & Math) [2,0 PUNTOS]
 * Calculadora de ELO FIDE y Modificador K
 *
 * @param {number} eloActual - ELO del jugador (entero positivo).
 * @param {number} eloRival - ELO del rival (entero positivo).
 * @param {number} resultadoReal - Resultado de la partida (0, 0.5 o 1).
 * @param {number} [kFactor=20] - Factor K de ajuste FIDE (por defecto 20).
 * @returns {Object|null} Objeto { eloAnterior, eloNuevo, variaciónNumRedondeada, expectativa } o null si los datos son inválidos.
 */
function calcularActualizacionElo(eloActual, eloRival, resultadoReal, kFactor = 20) {
  //--------------código aquí-------------------
  let eloNuevo
  let variacionNumRedondeada
  let expectativa
  if (eloRival < 0) {
    return null
  }
  if (eloActual < 0) {
    return null
  }
  if (!Number.isFinite(resultadoReal)) {
    return null
  }
  if (resultadoReal === 0 || resultadoReal === 0.5 || resultadoReal === 1) {
    expectativa = 1 / (1 + Math.pow(10, eloRival - eloActual) / 400);
    let variacionNum = kFactor * (resultadoReal - expectativa);
    eloNuevo = Math.floor(eloActual + variacionNum);
    variacionNumRedondeada = variacionNum.toFixed(2);
  } else {
    return null
  }

  return {
    eloAnterior: eloActual,
    eloNuevo: eloNuevo,
    variacion: variacionNumRedondeada,
    variacionTexto: expectativa
  };
}

  /**
   * EJERCICIO 2 (RA3.c - String) [2,0 PUNTOS]
   * Parser y Sanitizador de Notación FEN y PGN
   *
   * @param {string} cadenaFEN - Cadena FEN con 6 campos separados por espacio.
   * @param {string} etiquetaTorneo - Nombre del torneo para sanitizar.
   * @returns {Object|null} Objeto { torneoSaneado, piezasPosicion, turnoTexto, enroqueBlancoCorto, enroqueBlancoLargo } o null si falla.
   */
function analizarEstadoFEN(cadenaFEN, etiquetaTorneo) {
  //--------------código aquí-------------------
    let torneoSaneado = cadenaFEN.split(' ')
    let enroqueBlancoCorto
    let enroqueBlancoLargo
    let turnoTexto
    for (let i = 0; i < torneoSaneado.length; i++) {
      torneoSaneado[i]= torneoSaneado[i]
    }
    if (torneoSaneado[1].startsWith('w')){
      turnoTexto = 'BLANCAS'
    }else if (torneoSaneado[1].startsWith('b')){
      turnoTexto = 'NEGRAS'
    }
    if (torneoSaneado[2].includes('K')){
      enroqueBlancoCorto = 'true'
    }else if (torneoSaneado[2].includes('Q')){
      enroqueBlancoLargo = 'true'
    }
    let piezasPosicion = torneoSaneado[0]
    let etiquetaTorneoSaneada = etiquetaTorneo.toUpperCase().replaceAll(' ','_').padStart(10,'_')
  return {
    torneoSaneado: torneoSaneado,
    piezasPosicion: piezasPosicion,
    turnoTexto: turnoTexto,
    enroqueBlancoCorto: enroqueBlancoCorto,
    enroqueBlancoLargo: enroqueBlancoLargo
  };
}

  /**
   * EJERCICIO 3 (RA3.d - Date) [2,0 PUNTOS]
   * Control Numérico de Reloj Fischer y Marcas de Tiempo
   *
   * @param {number} timestampInicio - Marca de tiempo de inicio en ms.
   * @param {number} timestampFin - Marca de tiempo de fin en ms.
   * @param {number} tiempoRestanteMs - Tiempo restante en el reloj en ms.
   * @param {number} incrementoSegundos - Incremento por jugada en segundos.
   * @returns {Object|null} Objeto { tiempoGastadoMs, nuevoTiempoMs, relojDigital, caidaBandera, horaRegistro } o null si falla.
   */
  function procesarJugadaReloj(timestampInicio, timestampFin, tiempoRestanteMs, incrementoSegundos) {
    //--------------código aquí-------------------
    let tiempoGastado = timestampFin-timestampInicio;
    let caidaBandera=false;
    if (tiempoGastado < 0 ) {
      return null
    }
    let nuevoTiempoMs = tiempoRestanteMs-tiempoGastado;
    if (nuevoTiempoMs < 0) {
      caidaBandera = true
    }else{
      nuevoTiempoMs +=incrementoSegundos*1000;
    }
    let minutos= Math.floor((nuevoTiempoMs /1000)/60);
    let segundos = (nuevoTiempoMs/1000)-(minutos*60);
    let relojDigital = `${minutos.toString().padStart(2,"0")}:${segundos.toString().padStart(2,"0")}`;
    let horaRegistro = timestampInicio.toString()


    return {
      tiempoGastadoMs: tiempoGastado,
      nuevoTiempoMs: nuevoTiempoMs,
      relojDigital: relojDigital,
      caidaBandera: caidaBandera,
      horaRegistro: horaRegistro
    };
  }


  /**
   * EJERCICIO 4 (RA3.e, RA3.f - BOM: Window, Location, Navigator) [2,0 PUNTOS]
   * Gestor BOM de Sala de Juego y Detección Responsive
   *
   * @param {string} [urlSimulada] - URL opcional para pruebas de entorno.
   * @returns {Object} Objeto { parametrosUrl, anchoViewport, tipoDispositivo, estadoRed, idioma }.
   */
function inspeccionarEntornoSala(urlSimulada) {
  //--------------código aquí-------------------
    let parametrosUrl={}
    let interrogacion = urlSimulada.indexOf('?')
  let separacionParametrosUrl = urlSimulada.slice(interrogacion,parametrosUrl.length);
    // let datos = separacionParametrosUrl.split('&');
    // // for (let i = 0; i < datos.length; i++) {
    // //   clave = datos[i].split('=');
    // //   parametrosUrl = parametrosUrl[clave];
    // //
    // // }

    let estadoRed =navigator.onLine
    let idioma = navigator.language
    let ancho = null
    let tipoDispositivo = null

  return {
    parametrosUrl: parametrosUrl,
    anchoViewport: ancho,
    tipoDispositivo: tipoDispositivo,
    estadoRed: estadoRed,
    idioma: idioma
  };
}
//
//   /**
//    * EJERCICIO 5 (RA3.g - Storage, JSON & Cookies) [2,0 PUNTOS]
//    * Persistencia del Estado de Partida y Preferencias
//    *
//    * @param {string|number} idPartida - Identificador único de la partida.
//    * @param {Object} objetoEstado - Objeto con el estado del juego.
//    * @param {string} temaPreferido - Nombre del tema visual elegido.
//    * @returns {boolean} true si el guardado completó con éxito o false si capturó una excepción.
//    */
// function guardarSesionPartida(idPartida, objetoEstado, temaPreferido) {
//   try {
//     //--------------código aquí-------------------
//
//
//   } catch (e) {
//     console.error('Error al guardar en el almacenamiento:', e);
//     return false;
//   }
// }
// === SUITE DE COMPROBACIÓN AUTOMATIZADA
// Test 1: ELO FIDE
const res1 = calcularActualizacionElo(2000, 2000, 1, 20);

// Test 2: FEN Parser
const fenTest = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const res2 = analizarEstadoFEN(fenTest, ' fide 2026 ');

// Test 3: Reloj Fischer
const inicio = Date.now();
const fin = inicio + 5000;
const res3 = procesarJugadaReloj(inicio, fin, 300000, 3);

// Test 4: BOM & Query Params
const res4 = inspeccionarEntornoSala('/play?sala=FIDE_402&modo=blitz');

// // Test 5: Storage & Cookies
// const estadoMock = { id: 101, fen: fenTest, turno: 'w' };
// const res5 = guardarSesionPartida(101, estadoMock, 'madera_oscura');

console.log('=== Pruebas Realiazadas ===');