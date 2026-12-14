// Ejercicio 2: Parseador de Notación Algebraica PGN (slice, endsWith, indexOf) [2,0 Puntos]

// Dada una jugada PGN individual (ej. 'Nxf7+', 'e4', 'Qxf7#'), crea la función parsearJugadaPGN(jugada) que analice la cadena:
// • Detección de Eventos (0,75 pts): Identifique si la jugada finaliza con jaque mate (endsWith('#')) o jaque simple (endsWith('+')) y si es una captura (includes('x')).
// • Identificación de Pieza (0,5 pts): Extraiga la letra de la pieza atacante (si la primera letra es mayúscula 'N', 'B', 'R', 'Q', 'K') usando slice(0, 1) o charAt(0) (si empieza por minúscula es un Peón 'P').
// • Casilla Destino (0,75 pts): Extraiga la casilla de destino (las dos últimas letras sin el símbolo especial final) empleando slice() o substring().

function parsearJugadaPGN(jugada){
    let captura = jugada.includes('x');
    let piezas = ['N', 'B', 'R', 'Q', 'K'];
    let primeraLetra = jugada.charAt(0);
    let piezaAtacante = piezas.includes(primeraLetra) ? primeraLetra : 'P';

    if(jugada.endsWith('#')){
        return {Mensaje: "Jugada finalizada con Jaque mate", Captura: captura,PiezaAtacante:piezaAtacante,CasillaDestino: jugada.slice(-3, -1)};
    }else if(jugada.endsWith('+')){
        return {Mensaje: "Jugada finalizada con Jaque", Captura: captura,PiezaAtacante:piezaAtacante,CasillaDestino: jugada.slice(-3, -1)};
    }else{
        return {Mensaje: "Jugada finalizada", Captura: captura,PiezaAtacante:piezaAtacante,CasillaDestino: jugada.slice(-2)};
    }

}
// --- PRUEBAS EJERCICIO 2 ---

// 1. Movimiento simple de peón (sin captura, sin jaque, pieza 'P', destino 'e4')
console.log("1. Peón simple:", parsearJugadaPGN("e4"));

// 2. Movimiento de pieza mayor sin captura ni jaque (pieza 'N', destino 'f3')
console.log("2. Caballo simple:", parsearJugadaPGN("Nf3"));

// 3. Captura con jaque simple (captura true, jaque '+', pieza 'N', destino 'f7')
console.log("3. Captura + jaque:", parsearJugadaPGN("Nxf7+"));

// 4. Captura con jaque mate (captura true, mate '#', pieza 'Q', destino 'f7')
console.log("4. Captura + mate:", parsearJugadaPGN("Qxf7#"));

// 5. Captura de peón (captura true, pieza 'P', destino 'd5')
console.log("5. Captura de peón:", parsearJugadaPGN("exd5"));

// 6. Jaque simple con alfil o torre sin captura (jaque '+', captura false, destino 'b5')
console.log("6. Jaque simple:", parsearJugadaPGN("Bb5+"));