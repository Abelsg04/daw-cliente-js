/* ============================================================================
   CHULETA DE SUPERVIVENCIA PARA EL EXAMEN (DWEC - UT4)
   ============================================================================ */

// ============================================================================
// 1. ARRAYS Y SUS 5 MÉTODOS OBLIGATORIOS
// ============================================================================

// Crear siempre vacío con [], nunca new Array(n) si vas a usar .push()
const jugadas = [];
jugadas.push("e4");       // Añade al final
jugadas.push("e5");
jugadas.pop();            // Elimina y devuelve el último ("e5")
jugadas.includes("e4");   // true (comprueba si existe)

// Último elemento de cualquier array (índices van de 0 a length - 1)
const ultimaJugada = jugadas[jugadas.length - 1];

// Recorrer arrays (3 formas)
for (let i = 0; i < jugadas.length; i++) { /* con índice */ }
for (const j of jugadas) { /* valor directo */ }
jugadas.forEach((j, i) => { /* callback */ });

// Datos de prueba para operaciones agregadas
const jugadores = [
    { nombre: "Ana", elo: 1450, puntos: 3 },
    { nombre: "Luis", elo: 2520, puntos: 5 },
    { nombre: "Carlos", elo: 1390, puntos: 2 }
];

// .map() -> Transforma cada elemento y devuelve un array NUEVO del mismo tamaño
const nombresMayus = jugadores.map(j => j.nombre.toUpperCase());

// .filter() -> Devuelve un array NUEVO solo con los que cumplen la condición
const titulados = jugadores.filter(j => j.elo >= 2500);

// .find() -> Devuelve el PRIMER objeto/elemento que cumple la condición (o undefined)
const buscarAna = jugadores.find(j => j.nombre === "Ana");

// .reduce() -> Acumula todo en UN ÚNICO valor (no olvidar el 0 inicial)
const totalPuntos = jugadores.reduce((acc, j) => acc + j.puntos, 0);

// .sort() -> Ordena (Muta el original y ordena como texto: clonar con [...] y restar)
const mayorAMenor = [...jugadores].sort((a, b) => b.elo - a.elo);
const menorAMayor = [...jugadores].sort((a, b) => a.elo - b.elo);

// Unir arrays paralelos antes de ordenar para que no se desincronicen
const arrNombres = ["Ana", "Luis"];
const arrPuntos = [10, 50];
const clasificacion = arrNombres
    .map((nombre, i) => ({ nombre, puntos: arrPuntos[i] }))
    .sort((a, b) => b.puntos - a.puntos);


// ============================================================================
// 2. OBJETOS Y CLASES (POO)
// ============================================================================

class Jugador {
    constructor(nombre, elo) {
        this.nombre = nombre;
        this._elo = elo; // Guion bajo (_) OBLIGATORIO para evitar bucle infinito
    }

    get elo() {
        return this._elo;
    }

    set elo(valor) {
        if (valor > 1000) {
            this._elo = valor;
        }
    }

    // Método estático: se llama desde la clase -> Jugador.comparar(j1, j2)
    static comparar(j1, j2) {
        return j1.elo >= j2.elo ? j1 : j2;
    }
}

// Herencia con extends y super()
class JugadorTitulado extends Jugador {
    constructor(nombre, elo, titulo) {
        super(nombre, elo); // Primera línea obligatoria antes de usar 'this'
        this.titulo = titulo;
    }
}


// ============================================================================
// 3. FUNCIONES Y CLOSURES
// ============================================================================

// Arrow function devolviendo objeto directo (envolver llaves en paréntesis)
const crearFicha = nombre => ({ nombre: nombre, activo: true });

// Parámetros por defecto
function formatearJugada(san, numero = 1) {
    return `${numero}. ${san}`;
}

// Parámetros Rest (...args) -> Agrupa argumentos sueltos en un array
function sumarTodo(...numeros) {
    return numeros.reduce((acc, n) => acc + n, 0);
}

// Closure -> Función que recuerda una variable privada suya
function crearContador() {
    let cuenta = 0;
    return function () {
        cuenta++;
        return cuenta;
    };
}
const contar = crearContador(); // contar() -> 1, contar() -> 2


// ============================================================================
// 4. SET, MAP Y PATRONES DE DISEÑO
// ============================================================================

// Set -> Colección de valores ÚNICOS (ignora duplicados)
const aperturas = new Set(["Siciliana", "Española"]);
aperturas.add("Siciliana"); // No se duplica
aperturas.has("Española");  // true
console.log(aperturas.size); // 2

// Map -> Colección Clave-Valor
const ranking = new Map();
ranking.set("Carlsen", 2882);
ranking.get("Carlsen"); // 2882

// Patrón Singleton -> Garantiza una ÚNICA instancia en toda la aplicación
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

// Patrón Module -> Estado privado con IIFE + Closure + Interfaz pública
const RegistroFIDE = (function () {
    let privado = [];

    return {
        añadir(jugador) {
            privado.push(jugador);
        },
        listar() {
            return [...privado];
        }
    };
})();


// ============================================================================
// 5. VALIDACIÓN DEFENSIVA Y ERRORES (TypeError / RangeError)
// ============================================================================

function ejemploValidacion(tablero, fila, columna) {
    // TypeError -> Cuando el dato o matriz 2D no tiene el formato esperado
    if (
        !Array.isArray(tablero) ||
        tablero.length === 0 ||
        !tablero.every(f => Array.isArray(f) && f.length === tablero[0].length && f.length > 0)
    ) {
        throw new TypeError("El tablero no es una matriz válida.");
    }

    // RangeError -> Cuando el índice se sale de los límites permitidos
    if (
        !Number.isInteger(fila) || !Number.isInteger(columna) ||
        fila < 0 || fila >= tablero.length ||
        columna < 0 || columna >= tablero[0].length
    ) {
        throw new RangeError("Coordenadas fuera de rango.");
    }
}

/* ============================================================================
   CHECKLIST RÁPIDO ANTES DE ENTREGAR EL EXAMEN:
   1. ¿Convertí los números de prompt() con Number(...)?
   2. ¿Cloné el array con [...] antes de usar .sort()?
   3. ¿Usé this._propiedad dentro de get y set para no crear bucle infinito?
   4. ¿Llamé a super() en la primera línea del constructor de la clase hija?
   5. ¿Puse los throw new TypeError / RangeError arriba del todo de la función?
   ============================================================================ */