/*BLOQUE 01: Telemetría de Satélite CubeSat (2,0 Puntos)

Un nanosatélite registra en su ordenador de a bordo la carga de su batería y la paridad de la órbita actual.
1. Declara las variables bateriaCarga = 85, consumoSensor = 12 y orbitaNumero = 14.
2. Resta el consumo de la carga usando la asignación compuesta (-=).
3. Determina la fase orbital (diurna/nocturna) mediante la paridad del número de órbita (orbitaNumero % 2 === 0).
4. Evalúa con un operador ternario si el satélite está en 'ESTABLE' o 'MODO_AHORRO' (si carga < 30).
5. Imprime el reporte con Template Literals e incluye el tipo de dato de las variables usando typeof.*/

let bateriaCarga = 85;
let consumoSensor = 12;
let orbitanumero = 14;
bateriaCarga -= consumoSensor;
let faseOrbital = (orbitanumero % 2 === 0) ? "Diurna" : "Nocturna"
let evaluacionSatelite = (bateriaCarga > 30) ? "ESTABLE" : "MODO_AHORRO"

const reporte = `
======Reporte NANOSATELITE======
Bateria de la carga: ${bateriaCarga} del tipo ${typeof bateriaCarga}
Consmo del sensor: ${consumoSensor} del tipo ${typeof consumoSensor}
Orbita del nanosatélite: ${orbitanumero} del tipo ${typeof orbitanumero}
Fase orbital: ${faseOrbital} del tipo ${typeof faseOrbital}
Evaluacion del nanosatélite: ${evaluacionSatelite} del tipo ${typeof evaluacionSatelite}`

console.log(reporte);


/*BLOQUE 02: Gestor de Peticiones HTTP y Nivel SLA (2,0 Puntos)
El balanceador de carga de un servidor web debe procesar códigos de estado HTTP e inspeccionar latencias.
• a) Variables Iniciales (0,0 pts - Obligatorio): Declara codigoHTTP = 404 y latenciaMs = 120.
• b) Evaluación con Switch y Ternario (2,0 pts):
- Mediante una estructura switch, evalúa codigoHTTP (casos 200: 'OK', 401: 'No Autorizado', 404: 'No
    Encontrado', 500: 'Error Servidor'). Obligatorio incluir cláusula default para códigos no previstos (1,0 pt).
    - Con un operador ternario, asigna a la variable calidadServicio el valor 'ÓPTIMA' si latenciaMs < 150 o
    'DEGRADADA' en caso contrario (1,0 pt).*/

let codigHTTP = 404;
let latenciaMs = 160;
let mensajeHTTP;

switch(codigHTTP) {
    case 200:
        mensajeHTTP="OK"
        break;
    case 401:
        mensajeHTTP="No Autorizado"
        break;
    case 404:
        mensajeHTTP="No Encontrado"
        break;
    case 500:
        mensajeHTTP="Error Servidor"
        break;
    default:
        mensajeHTTP="Error en la base de los campos";
}
let calidadServicio = (latenciaMs < 150) ? "OPTIMA": "DEGRADADA";
console.log(calidadServicio);


/*BLOQUE 03: Control de Acceso a Quirófano Automatizado (2,5 Puntos)
El sistema informático de un hospital debe validar la entrada del personal médico a la zona de quirófanos:
    1. Declara las variables biometriaOK = true, nivelLicencia = 4, modoEmergencia = false y quirofanoBloqueado =
    false.
2. La entrada se autoriza si la biometría es correcta (biometriaOK), la licencia es mayor o igual a 3 o está activo el
modo emergencia (nivelLicencia >= 3 || modoEmergencia), Y el quirófano NO está bloqueado
(!quirofanoBloqueado).
3. Construye la condición lógica combinada (&&, ||, !) dentro de una estructura if / else e imprime por consola si el
    acceso se concede o se deniega.*/
const biometriaOK = true;
const nivelLicencia=4;
const modoEmergencia =false;
const quirofanobloqueado = false;
if (biometriaOK && (nivelLicencia >=4 || modoEmergencia) && !quirofanobloqueado) {
    console.log("Entrada autorizada")
}else{
    console.log("Entrada denegada")
}

/*BLOQUE 04: Generador de Malla de Sensores de Radiación 5x8 (3,5 Puntos)
Una planta solar monitoriza sus paneles usando una cuadrícula de 5 filas por 8 columnas de sensores.
    Se les proporciona la siguiente plantilla base en JavaScript para construir la matriz:
    const FILAS = 5;
const COLS = 8;
const SIMBOLO_ACTIVO = "#";
const SIMBOLO_INACTIVO = ".";
let mapaSensores = "";
// Desarrollar el código aquí...
console.log(mapaSensores);

Ejercicio 4.1: Renderizado de la Cuadrícula 5x8 (3,5 Puntos)
• Bucles Anidados (2,0 pts): Utiliza dos bucles for anidados (filas de 0 a 4 y columnas de 0 a 7) para recorrer las
40 celdas de la malla.
• Lógica de Paridad Módular (1,5 pts): Determina si una celda está activa ("#") o inactiva (".") evaluando si la
suma del índice de fila y columna es par ((f + c) % 2 === 0). Acumula la cadena de texto separando celdas con
espacios y añadiendo un salto de línea (\n) al final de cada fila.
• Instrucción de Salida: Muestra el resultado acumulado por consola ejecutando console.log(mapaSensores).*/


const FILAS = 5;
const COLS = 8;
const SIMBOLO_ACTIVO = "#";
const SIMBOLO_INACTIVO = ".";
let mapaSensores = "";

for (let i = 0; i < FILAS-1; i++) {
    for (let j = 0; j < COLS-1; j++) {
        if ((i+j) % 2 ===0){
            mapaSensores+=SIMBOLO_ACTIVO
        }else{
            mapaSensores+=SIMBOLO_INACTIVO
        }

    }
    mapaSensores += "\n"
}

console.log(mapaSensores);
