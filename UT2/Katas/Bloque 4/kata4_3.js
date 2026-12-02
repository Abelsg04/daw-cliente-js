const HISTORIAL = ['e4', 'e5', 'Nf3', '{apertura italiana}', 'Nc6', 'Bc4', 'Qxf7#', 'd6'];
let contadorJugadasValidas = 0;
for (const jugada of HISTORIAL) {
    if (jugada.startsWith('{')) {
        console.log(`[Omision] Comentario detectado: ${jugada}`);
        continue; // Salta a la siguiente iteracion
    }
    contadorJugadasValidas++;
    console.log(`Procesando jugada ${contadorJugadasValidas}: ${jugada}`);
    if (jugada.includes('#')) {
        console.log(`¡JAQUE MATE detectado en la jugada ${jugada}! Fin de la partida.`);
        break; // Detiene el bucle por completo
    }
}