// Kata 2.1 [Nivel Básico / Refuerzo]: Calculadora de Ventaja Material
// (Aritméticos y Asignación)
// Objetivo: Calcular la puntuación total de piezas capturadas y la diferencia de material usando
// operadores aritméticos y asignación compuesta (+=, -=).
// Instrucciones: En un archivo kata2_1.js:
// 1. Declara constantes con el valor estándar de cada pieza: PEON = 1, CABALLO = 3, ALFIL = 3, TORRE = 5, DAMA = 9.
// 2. Inicializa las variables de puntuación acumulada: puntosBlancas = 0 y puntosNegras = 0.
// 3. Simula la captura de piezas sumando puntos con +=: las blancas capturan 1 Dama (♛) y 2 Peones (♟); las negras capturan 1 Torre (♖) y 1 Caballo (♘).
// 4. Calcula la diferencia de ventaja material (puntosBlancas - puntosNegras).
// 5. Muestra en consola los totales y la ventaja formateados mediante Template Literals.

const PEON = 1, CABALLO = 3,ALFIL = 3, TORRE = 5, DAMA = 9;
let puntosBlancas = 0;
let puntosNegras = 0;

// Capturas acumuladas Blancas (Dama + 2 Peones)
puntosBlancas += DAMA;
puntosNegras += PEON * 2;

// Capturas acumuladas Negras (Torre + Caballo)
puntosNegras += TORRE + CABALLO;

const ventaja = puntosBlancas - puntosNegras;
console.log(`Puntuación Blancas: ${puntosBlancas} pts | Puntuación Negras: ${puntosNegras} pts`);
console.log(`Diferencia de ventaja material: ${ventaja} pts a favor de las Blancas.`);
