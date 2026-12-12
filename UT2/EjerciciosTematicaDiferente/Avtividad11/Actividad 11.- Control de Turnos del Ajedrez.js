// Vas a crear un pequeño sistema que controle los turnos de una partida de ajedrez.
// El sistema debe simular el flujo de varios turnos y mostrar mensajes según el estado actual de la partida.
// FASE1
// Requisitos
// Crea una función iniciarPartida() que:
//     Declare una variable turnoActual (empieza en 1).
//     Declare una constante turnosMaximos (por ejemplo, 10).
//     Use un bucle while para simular los turnos.
// En cada turno:
//     Determina de quién es el turno:
//         Si el número de turno es impar → Blancas
//         Si es par → Negras
//     Usa una función auxiliar esTurnoDeBlancas(turno) que devuelva un booleano.
// Muestra un mensaje como:
//     Turno 1 → Mueven las ♙ blancas
//     Turno 2 → Mueven las ♟ negras
// Si el turno llega al último (turnosMaximos), muestra un mensaje final:
// Se alcanzó el número máximo de turnos. Partida finalizada.
// FASE 2
//     Cada 3 turnos, muestra un mensaje extra:
//     Recordatorio: revisa el reloj de juego.
//     Añade un contador de movimientos válidos (simulado).
//     Usa un operador ternario para sumar 1 solo si turnoActual es par (por ejemplo, “las negras hacen un movimiento válido”).


function iniciarPartida(){
    let turnoActual = 1;
    const turnosMaximos =10;
    let turno3=turnoActual+2;
    let movimientosValidos = 0;
    while(turnoActual <= turnosMaximos){
        if(turnoActual === turno3){
            console.log("Recordatorio: revisa el reloj de juego.")
            turno3+=3
        }
        console.log(esTurnoDeBlancas(turnoActual) ? `Turno ${turnoActual} → Mueven las ♙ blancas` : `Turno ${turnoActual} → Mueven las ♟ negras`);
        turnoActual % 2 === 0 ? console.log(`Las negras hacen un movimiento válido (${++movimientosValidos})`) : null;
        turnoActual++;
    }
    console.log("Se alcanzó el número máximo de turnos. Partida finalizada.");
}
function esTurnoDeBlancas(turno){
    return turno % 2 !== 0;
}
iniciarPartida()