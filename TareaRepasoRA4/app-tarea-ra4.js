/**
 * DWEC (0612) - MÓDULO DE DESARROLLO WEB EN ENTORNO CLIENTE
 * UNIDAD DIDÁCTICA 4 / RA4: ESTRUCTURAS DEFINIDAS POR EL USUARIO EN ES6+
 *
 * TAREA ENTREGABLE INTEGRADORA: MOTOR DE ANÁLISIS DE PARTIDAS FIDE
 *
 * ============================================================================
 * INSTRUCCIONES GENERALES Y REGLAS DE ORO (ESTÁNDAR PROFESIONAL DWEC):
 * 1. NO MODIFIQUE los nombres de las funciones, clases, métodos ni parámetros.
 * 2. PROHIBIDO el uso de 'var' o comparaciones no estrictas ('==').
 * 3. PROHIBIDO mutar directamente los arrays u objetos recibidos por parámetro.
 * 4. Para validar su trabajo, ejecute este archivo con Node.js ('node app-tarea-ra4.js')
 *    o a través de la terminal integrada de WebStorm.
 * ============================================================================
 */

/**
 * EJERCICIO 1: Cartografía del Tablero e Inmutabilidad (Arrays 2D)
 *
 * Crea una matriz bidimensional cuadrada (dimension x dimension) donde cada celda
 * contenga inicialmente el valor 'piezaDefecto'.
 * RESTRICCIÓN OBLIGATORIA: Debe emplearse Array.from() de forma que ninguna fila
 * comparta referencias de memoria con otra.
 *
 * @param {number} [dimension=8] - Tamaño del tablero (filas y columnas). Entero > 0.
 * @param {*} [piezaDefecto=null] - Contenido inicial de cada casilla.
 * @returns {Array<Array<*>>} Matriz 2D generada.
 * @throws {TypeError} Si dimension no es un número entero positivo.
 */
function crearMatrizTablero(dimension = 8, piezaDefecto = null) {
    if (!Number.isInteger(dimension) || dimension <= 0) {
        throw new TypeError('La dimension debe ser un entero positivo.');
    }

    return Array.from({ length: dimension }, () =>
        Array.from({ length: dimension }, () => piezaDefecto)
    );
}

/**
 * Posiciona una pieza en una casilla dada devolviendo un NUEVO tablero (inmutable).
 *
 * @param {Array<Array<*>>} tablero - Matriz 2D origen.
 * @param {number} fila - Índice de fila (0 a dimension-1).
 * @param {number} columna - Índice de columna (0 a dimension-1).
 * @param {*} pieza - Identificador o dato de la pieza.
 * @returns {Array<Array<*>>} Nuevo tablero con la pieza colocada sin mutar el original.
 * @throws {TypeError} Si el tablero no es una matriz válida.
 * @throws {RangeError} Si las coordenadas están fuera de los límites del tablero.
 */
function posicionarPieza(tablero, fila, columna, pieza) {
    if (!Array.isArray(tablero) || tablero.length === 0) {
        throw new TypeError('El tablero no es una matriz valida.');
    }
    if (fila < 0 || fila >= tablero.length || columna < 0 || columna >= tablero[0].length) {
        throw new RangeError('Coordenadas fuera de los limites del tablero.');
    }

    return tablero.map((filaActual, i) => {
        if (i === fila) {
            const nuevaFila = [...filaActual];
            nuevaFila[columna] = pieza;
            return nuevaFila;
        }
        return [...filaActual];
    });
}

/**
 * EJERCICIO 2: Operaciones Agregadas (Pipeline Funcional Inmutable)
 *
 * Procesa un listado de partidas para generar un ranking de rendimiento por jugador.
 * RESTRICCIÓN ANTI-CHEAT: PROHIBIDO el uso de bucles imperativos ('for', 'while', 'forEach').
 * Resuelva la agregación EXCLUSIVAMENTE encadenando filter(), map(), reduce() y sort().
 *
 * Reglas de procesamiento:
 * 1. Filtrar solo partidas con finalizada === true, elo >= eloMinimo y con precisiones válidas.
 * 2. Calcular la precisión media de cada partida redondeada a 2 decimales.
 * 3. Consolidar por jugador (normalizando el nombre en mayúsculas sin espacios).
 * 4. Ordenar descendentemente por precisionMedia; en caso de empate, por mayor Elo.
 *
 * @param {Array<Object>} partidasArray - Lista de objetos de partidas.
 * @param {number} [eloMinimo=2000] - Umbral mínimo de ELO.
 * @returns {Array<Object>} Array de objetos { jugador, elo, precisionMedia, partidasEvaluadas }
 * @throws {TypeError} Si partidasArray no es un array.
 */
function analizarRendimientoJugadores(partidasArray, eloMinimo = 2000) {
    if (!Array.isArray(partidasArray)) {
        throw new TypeError('Se esperaba un array de partidas.');
    }

    const resumenPorJugador = partidasArray
        .filter(partida =>
            partida.finalizada === true &&
            partida.elo >= eloMinimo &&
            Array.isArray(partida.precisiones) &&
            partida.precisiones.length > 0
        )
        .map(partida => {
            const suma = partida.precisiones.reduce((acc, num) => acc + num, 0);
            const media = Number((suma / partida.precisiones.length).toFixed(2));
            const nombreLimpio = partida.jugador.trim().toUpperCase().replaceAll(' ', '');

            return {
                jugador: nombreLimpio,
                elo: partida.elo,
                precision: media
            };
        })
        .reduce((acc, item) => {
            if (!acc[item.jugador]) {
                acc[item.jugador] = {
                    jugador: item.jugador,
                    elo: item.elo,
                    sumaTotal: item.precision,
                    partidasEvaluadas: 1
                };
            } else {
                if (item.elo > acc[item.jugador].elo) {
                    acc[item.jugador].elo = item.elo;
                }
                acc[item.jugador].sumaTotal += item.precision;
                acc[item.jugador].partidasEvaluadas += 1;
            }
            return acc;
        }, {});

    return Object.values(resumenPorJugador)
        .map(dato => ({
            jugador: dato.jugador,
            elo: dato.elo,
            precisionMedia: Number((dato.sumaTotal / dato.partidasEvaluadas).toFixed(2)),
            partidasEvaluadas: dato.partidasEvaluadas
        }))
        .sort((a, b) => {
            if (b.precisionMedia !== a.precisionMedia) {
                return b.precisionMedia - a.precisionMedia;
            }
            return b.elo - a.elo;
        });
}

/**
 * EJERCICIO 3: Funciones de Orden Superior, Closures y Encapsulamiento
 *
 * Fábrica de relojes de ajedrez Fischer con estado privado blindado en un closure.
 * RESTRICCIÓN: Las variables 'tiempoRestante', 'jugadasContadas' y 'activo' NO deben
 * ser accesibles desde fuera del objeto retornado ni guardarse en variables globales.
 *
 * @param {number} tiempoInicialSegundos - Tiempo inicial de la partida.
 * @param {number} [incrementoSegundos=0] - Bonificación por jugada completada.
 * @returns {Object} Objeto controlador con métodos: iniciar(), detener(), marcarJugada(segundos), obtenerEstado()
 * @throws {TypeError} Si los parámetros no son enteros válidos.
 */
function crearRelojAjedrez(tiempoInicialSegundos, incrementoSegundos = 0) {
    if (!Number.isInteger(tiempoInicialSegundos) || tiempoInicialSegundos <= 0 || !Number.isInteger(incrementoSegundos) || incrementoSegundos < 0) {
        throw new TypeError('Los tiempos deben ser numeros enteros validos.');
    }

    let tiempoRestante = tiempoInicialSegundos;
    let jugadasContadas = 0;
    let activo = false;

    return {
        iniciar() {
            if (activo || tiempoRestante <= 0) {
                return false;
            }
            activo = true;
            return true;
        },

        detener() {
            if (!activo) {
                return false;
            }
            activo = false;
            return true;
        },

        marcarJugada(segundosConsumidos) {
            if (!activo) {
                throw new Error('El reloj no esta activo.');
            }
            if (typeof segundosConsumidos !== 'number' || segundosConsumidos < 0) {
                throw new TypeError('Los segundos consumidos no pueden ser negativos.');
            }

            tiempoRestante = tiempoRestante - segundosConsumidos;

            if (tiempoRestante <= 0) {
                tiempoRestante = 0;
                activo = false;
            } else {
                tiempoRestante = tiempoRestante + incrementoSegundos;
                jugadasContadas++;
            }

            return tiempoRestante;
        },

        obtenerEstado() {
            return {
                tiempoRestante: tiempoRestante,
                jugadasContadas: jugadasContadas,
                caidaBandera: tiempoRestante <= 0,
                activo: activo
            };
        }
    };
}

/**
 * EJERCICIO 4: Programación Orientada a Objetos en ES6+ (Clases, Privacidad y Polimorfismo)
 */
class PiezaAjedrez {
    #id;
    #color;
    #posicion;

    constructor(id, color, posicion) {
        if (new.target === PiezaAjedrez) {
            throw new TypeError('No se puede instanciar PiezaAjedrez directamente.');
        }
        this.#id = id;
        this.#color = color;
        this.posicion = posicion;
    }

    get id() {
        return this.#id;
    }

    get color() {
        return this.#color;
    }

    get posicion() {
        return this.#posicion;
    }

    set posicion(nuevaPosicion) {
        if (!nuevaPosicion || nuevaPosicion.fila < 0 || nuevaPosicion.fila > 7 || nuevaPosicion.columna < 0 || nuevaPosicion.columna > 7) {
            throw new RangeError('Posicion fuera del tablero (0-7).');
        }
        this.#posicion = Object.freeze({
            fila: nuevaPosicion.fila,
            columna: nuevaPosicion.columna
        });
    }

    calcularCasillasAlcanzables() {
        throw new Error("Método abstracto.");
    }
}

class Torre extends PiezaAjedrez {
    constructor(id, color, posicion) {
        super(id, color, posicion);
    }

    calcularCasillasAlcanzables(dimension = 8) {
        const casillas = [];
        const filaActual = this.posicion.fila;
        const colActual = this.posicion.columna;

        for (let i = 0; i < dimension; i++) {
            if (i !== filaActual) {
                casillas.push({ fila: i, columna: colActual });
            }
            if (i !== colActual) {
                casillas.push({ fila: filaActual, columna: i });
            }
        }

        return casillas;
    }
}

class Caballo extends PiezaAjedrez {
    constructor(id, color, posicion) {
        super(id, color, posicion);
    }

    calcularCasillasAlcanzables() {
        const movimientos = [
            [-2, -1], [-2, 1],
            [-1, -2], [-1, 2],
            [1, -2], [1, 2],
            [2, -1], [2, 1]
        ];
        const casillas = [];
        const filaActual = this.posicion.fila;
        const colActual = this.posicion.columna;

        for (let i = 0; i < movimientos.length; i++) {
            const nuevaFila = filaActual + movimientos[i][0];
            const nuevaCol = colActual + movimientos[i][1];

            if (nuevaFila >= 0 && nuevaFila <= 7 && nuevaCol >= 0 && nuevaCol <= 7) {
                casillas.push({ fila: nuevaFila, columna: nuevaCol });
            }
        }

        return casillas;
    }
}

/**
 * EJERCICIO 5: Estructuras Avanzadas (Set, Map) y Patrón Singleton
 *
 * Gestor oficial de emparejamientos del torneo.
 * RESTRICCIÓN: Debe aplicar el patrón Singleton. Emplear un Map interno para asociar fideId
 * con datos del jugador y un Set para registrar emparejamientos únicos canónicos.
 */
class GestorTorneoFIDE {
    static #instancia = null;
    #jugadoresMap;
    #emparejamientosSet;

    constructor() {
        if (GestorTorneoFIDE.#instancia) {
            return GestorTorneoFIDE.#instancia;
        }
        this.#jugadoresMap = new Map();
        this.#emparejamientosSet = new Set();
        GestorTorneoFIDE.#instancia = this;
    }

    static getInstancia() {
        if (!GestorTorneoFIDE.#instancia) {
            GestorTorneoFIDE.#instancia = new GestorTorneoFIDE();
        }
        return GestorTorneoFIDE.#instancia;
    }

    registrarJugador(fideId, datosObj) {
        const copiaCongelada = Object.freeze({ ...datosObj });
        this.#jugadoresMap.set(fideId, copiaCongelada);
        return this.#jugadoresMap.size;
    }

    obtenerJugador(fideId) {
        if (!this.#jugadoresMap.has(fideId)) {
            return null;
        }
        return this.#jugadoresMap.get(fideId);
    }

    registrarEmparejamiento(fideId1, fideId2) {
        if (!this.#jugadoresMap.has(fideId1) || !this.#jugadoresMap.has(fideId2) || fideId1 === fideId2) {
            return false;
        }

        const clave = [fideId1, fideId2].sort().join('::');

        if (this.#emparejamientosSet.has(clave)) {
            return false;
        }

        this.#emparejamientosSet.add(clave);
        return true;
    }

    totalEmparejamientosUnicos() {
        return this.#emparejamientosSet.size;
    }
}

// ============================================================================
// SUITE DE AUTOEVALUACIÓN CON console.assert()
// Descomente y ejecute para comprobar el progreso de sus funciones
// ============================================================================
console.log("=== EJECUTANDO PRUEBAS DE TAREA ENTREGABLE ===");
// const t1 = crearMatrizTablero(8, null);
// console.assert(t1.length === 8 && t1[0].length === 8, "Error en crearMatrizTablero");
console.log("=== FIN DE PRUEBAS ===");