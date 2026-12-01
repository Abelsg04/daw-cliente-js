// Ejercicio 2: Parseador de Notación Algebraica PGN (slice, endsWith, indexOf) [2,0 Puntos]

// Dada una jugada PGN individual (ej. 'Nxf7+', 'e4', 'Qxf7#'), crea la función parsearJugadaPGN(jugada) que analice la cadena:
// • Detección de Eventos (0,75 pts): Identifique si la jugada finaliza con jaque mate (endsWith('#')) o jaque simple (endsWith('+')) y si es
// una captura (includes('x')).
// • Identificación de Pieza (0,5 pts): Extraiga la letra de la pieza atacante (si la primera letra es mayúscula 'N', 'B', 'R', 'Q', 'K') usando
// slice(0, 1) o charAt(0) (si empieza por minúscula es un Peón 'P').
// • Casilla Destino (0,75 pts): Extraiga la casilla de destino (las dos últimas letras sin el símbolo especial final) empleando slice() o
// substring().
function parsearJugadaPGN(jugada){
    let finalizacion
    if(jugada.endsWith('#')){
        finalizacion = 'Jaque Mate'
    }else if(jugada.endsWith('+')){
        finalizacion = 'Jaque'
    }
    if(jugada.includes('x')){
        finalizacion += ' Captura de pieza'
    }
    let pieza
    let primeraLetra = jugada.charAt(0)
    if(primeraLetra >= 'A' && primeraLetra <= 'Z'){
        pieza = primeraLetra
    }else{
        pieza = 'P'
    }
    let casillaDestino = jugada;
    if (jugada.endsWith('#') || jugada.endsWith('+')) {
        casillaDestino = jugada.slice(0, -1);
    }
    casillaDestino = casillaDestino.slice(-2);
    return{finalizacion,pieza,casillaDestino};
}
let jugada = 'Qxf7+'
console.log(parsearJugadaPGN(jugada))