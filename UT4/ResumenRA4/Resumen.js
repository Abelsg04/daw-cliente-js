/* ============================================================================
   BLOQUE 1: ARRAYS BÁSICOS, INTERMEDIOS Y MATRICES 2D
   Fuentes: UT4.1.- Arrays.pdf, Manual Consulta Rápida y Katas Bloque 1
   ============================================================================ */

// --- 1.1 Creación, acceso y propiedad length ---
const jugadores = ["Ana", "Luis", "Carlos", "Marta"];
const jugadas = [];
console.log(jugadores[0]); // "Ana"
console.log(jugadores.length); // 4

// --- 1.2 Métodos de mutación (modifican el array original) ---
const piezas = ["Dama", "Torre"];
piezas.push("Alfil");      // Añade al final -> ["Dama", "Torre", "Alfil"]
const ultima = piezas.pop(); // Elimina y devuelve el último ("Alfil")
piezas.unshift("Rey");     // Añade al principio -> ["Rey", "Dama", "Torre"]
const primera = piezas.shift(); // Elimina y devuelve el primero ("Rey")

// --- 1.3 Corte y modificación avanzada (slice vs splice) ---
const tablero1D = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
const piezasPrincipales = tablero1D.slice(0, 5); // Copia índices 0 a 4 (NO muta el original)
tablero1D.splice(2, 1, 'B'); // Elimina 1 elemento en índice 2 e inserta 'B' (SÍ muta)

// --- 1.4 Inicialización con Array.fill() y Array.from() ---
const filaPeones = Array(8).fill('P'); // ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P']

// Matriz 2D segura sin compartir referencias en memoria entre filas
function crearTableroVacio(dimension = 8, defecto = '.') {
    return Array.from({ length: dimension }, () =>
        Array.from({ length: dimension }, () => defecto)
    );
}

// --- 1.5 Búsqueda e Iteración ---
const historial = ["Rey", "Dama", "Torre", "Alfil", "Torre"];
historial.indexOf("Torre");     // 2 (primer índice encontrado, o -1 si no existe)
historial.lastIndexOf("Torre"); // 4 (último índice encontrado)
historial.includes("Reina");    // false (booleano)

for (let i = 0; i < historial.length; i++) { /* acceso con índice i */ }
for (const pieza of historial) { /* acceso directo al valor */ }
historial.forEach((pieza, i) => { /* callback por cada elemento */ });


/* ============================================================================
   BLOQUE 2: OPERACIONES AGREGADAS E INMUTABILIDAD
   Fuentes: UT4.1, UT4.2.1 (Spread), UT4.2 (4.5), Manual y Katas Bloque 2
   ============================================================================ */

const listaJugadores = [
    { nombre: "Ana", elo: 1450, puntos: 3 },
    { nombre: "Luis", elo: 2520, puntos: 5 },
    { nombre: "Carlos", elo: 1390, puntos: 2 },
    { nombre: "Sofía", elo: 2610, puntos: 6 }
];

// --- 2.1 map(): Transforma cada elemento y devuelve un NUEVO array del mismo tamaño ---
const nombresMayus = listaJugadores.map(j => j.nombre.toUpperCase());

// --- 2.2 filter(): Devuelve un NUEVO array solo con los que cumplen la condición ---
const titulados = listaJugadores.filter(j => j.elo >= 2500);

// --- 2.3 find(): Devuelve el PRIMER elemento que cumple la condición (o undefined) ---
const partidas = ["0-1", "1/2-1/2", "1-0", "1-0"];
const primeraVictoria = partidas.find(res => res === "1-0"); // "1-0"

// --- 2.4 reduce(): Acumula todos los elementos en un ÚNICO valor ---
// Sintaxis: array.reduce((acumulador, elementoActual) => nuevoAcumulador, valorInicial)
const puntosTotales = listaJugadores.reduce((acc, j) => acc + j.puntos, 0);

// --- 2.5 Operador Spread (...) e Inmutabilidad ---
const blancas = ["Rey", "Dama"];
const negras = ["Torre", "Alfil"];
const todas = [...blancas, ...negras];         // Combinar arrays sin mutar
const copiaJugadores = [...listaJugadores];    // Clonado superficial (shallow copy)

// --- 2.6 sort(): Ordenar (¡CUIDADO! Muta el original y por defecto ordena como texto) ---
// Para ordenar sin mutar, clonar primero con [...] o usar .toSorted()
const rankingDesc = [...listaJugadores].sort((a, b) => b.elo - a.elo); // Mayor a menor
const rankingAsc = [...listaJugadores].sort((a, b) => a.elo - b.elo);  // Menor a mayor

// --- 2.7 Modificación inmutable de Matriz 2D (map + spread) ---
function posicionarPiezaInmutable(tablero, fila, columna, pieza) {
    return tablero.map((filaActual, idxFila) => {
        if (idxFila === fila) {
            const copiaFila = [...filaActual];
            copiaFila[columna] = pieza;
            return copiaFila;
        }
        return [...filaActual];
    });
}


/* ============================================================================
   BLOQUE 3: FUNCIONES, CLOSURES, CALLBACKS Y MODULARIZACIÓN
   Fuentes: UT4.2 (4.3), Manual Consulta Rápida y Katas Bloque 3
   ============================================================================ */

// --- 3.1 Función declarada (soporta Hoisting) y parámetros por defecto ---
function formatearJugada(san, numero = 1) {
    return `${numero}. ${san}`; // Ej: "1. e4"
}

// --- 3.2 Función Flecha (Arrow Function) ---
const diferenciaElo = (elo1, elo2) => Math.abs(elo1 - elo2);

// --- 3.3 Parámetros Rest (...args): Agrupa argumentos sueltos en un array ---
function totalizarPuntos(...puntuaciones) {
    return puntuaciones.reduce((acc, p) => acc + p, 0);
}
// Uso: totalizarPuntos(1, 0.5, 1, 0) -> 2.5

// --- 3.4 Callback: Función pasada como parámetro a otra función ---
function procesarPartidas(listaPartidas, callback) {
    for (const partida of listaPartidas) {
        callback(partida);
    }
}
// Uso: procesarPartidas(["e4 e5", "d4 d5"], p => console.log(p));

// --- 3.5 Closure: Función interna que recuerda las variables de su función exterior ---
function crearContadorJugadas() {
    let cuenta = 0; // Variable privada protegida por el closure
    return function () {
        cuenta++;
        return cuenta;
    };
}
const contarJugada = crearContadorJugadas();
// contarJugada() -> 1 | contarJugada() -> 2

// --- 3.6 Módulos ES6 (export / import entre archivos .js) ---
// export const MAX_JUGADAS = 100;
// export function iniciarJuego() {}
// export default function resetearTablero() {}
// import resetearTablero, { iniciarJuego, MAX_JUGADAS } from "./tablero.js";


/* ============================================================================
   BLOQUE 4: PROGRAMACIÓN ORIENTADA A OBJETOS (OBJETOS, CLASES Y HERENCIA)
   Fuentes: UT4.2 (4.4), Manual Consulta Rápida y Katas Bloque 4
   ============================================================================ */

// --- 4.1 Objeto Literal y contexto 'this' ---
const piezaConcreta = {
    tipo: "Caballo",
    color: "Blanco",
    casilla: "g1",
    mover(nuevaCasilla) {
        this.casilla = nuevaCasilla; // Usar funciones normales (no flecha) para conservar 'this'
    }
};

// --- 4.2 Clases ES6, Getters/Setters y Métodos Estáticos ---
class JugadorAjedrez {
    constructor(nombre, elo) {
        this.nombre = nombre;
        this._elo = elo; // Guion bajo (_) para evitar bucle infinito con getter/setter
    }

    get elo() {
        return this._elo;
    }

    set elo(nuevoElo) {
        if (nuevoElo > 1000) {
            this._elo = nuevoElo;
        }
    }

    // Método estático: se llama desde la clase (JugadorAjedrez.compararElo(j1, j2))
    static compararElo(j1, j2) {
        return j1.elo >= j2.elo ? j1 : j2;
    }
}

// --- 4.3 Herencia con extends y super() ---
class RelojBase {
    constructor(hora, minuto, segundo) {
        this.hora = hora;
        this.minuto = minuto;
        this.segundo = segundo;
    }
}

class RelojFischer extends RelojBase {
    constructor(hora, minuto, segundo, incremento) {
        super(hora, minuto, segundo); // Obligatorio llamar a super() antes de usar 'this'
        this.incremento = incremento;
    }
}


/* ============================================================================
   BLOQUE 5: COLECCIONES ESPECIALES (SET, MAP) Y PATRONES DE DISEÑO
   Fuentes: Manual Consulta Rápida, Katas Bloque 5 y UT4.2 (Factory)
   ============================================================================ */

// --- 5.1 Set: Colección de valores ÚNICOS (ignora duplicados automáticamente) ---
const aperturas = new Set(["Defensa Siciliana", "Apertura Española"]);
aperturas.add("Gambito de Dama");
aperturas.add("Defensa Siciliana"); // Ignorado
aperturas.has("Apertura Española"); // true
aperturas.delete("Gambito de Dama");
console.log(aperturas.size);        // 2

// --- 5.2 Map: Colección Clave-Valor ---
const clasificacion = new Map();
clasificacion.set("Carlsen", 2882);
clasificacion.set("Nakamura", 2802);
clasificacion.get("Carlsen"); // 2882
clasificacion.has("Carlsen"); // true
clasificacion.delete("Nakamura");
console.log(clasificacion.size); // 1

// --- 5.3 Patrón Factory (Fábrica de objetos) ---
class PiezaFactory {
    static crearPieza(tipo, color) {
        return {
            tipo,
            color,
            descripcion: `${tipo} de color ${color}`
        };
    }
}

// --- 5.4 Patrón Singleton (Garantiza UNA ÚNICA instancia en toda la app) ---
class MotorAjedrez {
    static instancia = null;

    constructor(nivel = 20) {
        if (MotorAjedrez.instancia) {
            return MotorAjedrez.instancia;
        }
        this.nivel = nivel;
        MotorAjedrez.instancia = this;
    }
}

// --- 5.5 Patrón Module (Estado privado con IIFE + Closure + Interfaz pública) ---
const FIDERegistry = (function () {
    let registros = []; // Privado

    return {
        registrar(jugador) {
            registros.push(jugador);
        },
        listar() {
            return [...registros];
        }
    };
})();


/* ============================================================================
   BLOQUE 6: VALIDACIÓN DEFENSIVA Y LANZAMIENTO DE ERRORES (JSDOC / TESTS)
   Fuentes: Ejercicios de Cartografía del Tablero (RA4)
   ============================================================================ */

// --- 6.1 TypeError: Cuando el tipo de dato o estructura no es válido ---
function validarEnteroPositivo(n) {
    if (!Number.isInteger(n) || n <= 0) {
        throw new TypeError("Debe ser un número entero positivo.");
    }
}

function validarMatriz2D(tablero) {
    if (
        !Array.isArray(tablero) ||
        tablero.length === 0 ||
        !tablero.every(f => Array.isArray(f) && f.length === tablero[0].length && f.length > 0)
    ) {
        throw new TypeError("El tablero no es una matriz 2D válida.");
    }
}

// --- 6.2 RangeError: Cuando un índice o coordenada se sale de los límites ---
function validarCoordenadas(tablero, fila, columna) {
    if (
        !Number.isInteger(fila) ||
        !Number.isInteger(columna) ||
        fila < 0 || fila >= tablero.length ||
        columna < 0 || columna >= tablero[0].length
    ) {
        throw new RangeError("Coordenadas fuera de los límites del tablero.");
    }
}
