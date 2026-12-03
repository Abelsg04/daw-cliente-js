// Kata 1.2 [Nivel Intermedio]: Figuras Unicode (♔, ♟, ♘, ♖, ♕) y Conversión
// Explícita
// Objetivo: Trabajar con caracteres Unicode de piezas de ajedrez y conversión explícita de cadenas a números
// con Number().
// Instrucciones: En kata1_2.js:
// 1. Guarda en constantes las figuras Unicode del Rey Blanco ('♔'), la Dama ('♕'), la Torre ('♖'), el Caballo ('♘') y
// el Peón Negro ('♟').
// 2. Convierte explícitamente const casillasTexto = "64"; a número usando Number().
// 3. Muestra por consola las piezas Unicode y el número de casillas calculado.

const REY_BLANCO = "♔";
const DAMA_BLANCA = "♕";
const TORRE_BLANCA = "♖";
const CABALLO_BLANCO = "♘";
const PEON_NEGRO = "♟";
const CASILLAS_TEXTO = Number("64");
const casillasPorJugador = CASILLAS_TEXTO / 2;
console.log(`Tablero: ${CASILLAS_TEXTO} casillas (${casillasPorJugador} por bando).`);
console.log(`Piezas activas: Rey ${REY_BLANCO}, Dama ${DAMA_BLANCA}, Torre ${TORRE_BLANCA}, Caballo ${CABALLO_BLANCO} frente a Peón ${PEON_NEGRO}`);
