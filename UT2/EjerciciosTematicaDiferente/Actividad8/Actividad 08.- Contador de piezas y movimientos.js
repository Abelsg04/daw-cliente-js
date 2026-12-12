// 1. Contar alfiles en el tablero con un for
const tablero = ["♖", "♘", "♗", "♕", "♗", "♘", "♖", "♔"];
/***INTRODUCE CÓDIGO AQUÍ***/
let contadorAlfiles=0
for(let i = 0; i < tablero.length; i++){
    if(tablero[i] === "♗"){
        contadorAlfiles++;
    }
}
console.log(`Número de alfiles: ${contadorAlfiles}`);


// 2. Simular avance de un peón con while
/***INTRODUCE CÓDIGO AQUÍ***/ // el peón empieza en segunda fila
let filaPeon =2;
while(filaPeon !==8){
    console.log(filaPeon);
    filaPeon++;
}

console.log("¡El peón ha llegado a la octava fila y puede coronar!");


// 3. Comprobar si el rey está en jaque con do...while
let enJaque = false;
let jugada = 0;

do {
    jugada++;
    console.log(`Jugada ${jugada}: El rey está a salvo.`);

    if (jugada === 5) {
        enJaque = true;
    }
} while (!enJaque);

console.log("El rey está en jaque");

// 4. Usar continue para saltar el enroque(investigar sin IA)
const movimientos = ["e4", "d4", "O-O", "c5"];

for(let i = 0; i < movimientos.length; i++){
    if(movimientos[i] === "O-O"){
        continue;
    }
    console.log(movimientos[i]);
}

// 5. Usar break para detenerse al encontrar la dama(investigar sin IA)
const piezas = ["♙", "♘", "♗", "♕", "♖"];

for(let i = 0; i < piezas.length; i++){
    if(piezas[i]==="♕"){
        break;
    }
    console.log(piezas[i]);
}



