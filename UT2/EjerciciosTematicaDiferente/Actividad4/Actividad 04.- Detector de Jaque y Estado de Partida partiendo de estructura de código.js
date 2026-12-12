// --- Configuración inicial ---
// turno puede ser "blancas" o "negras"
// enJaque ¿El rey está en jaque?
// sinMovimientos ¿El rey no tiene movimientos legales?

/**
 * Comprueba el estado del rey, y lo muestra por consola
 */
function comprobarEstadoRey(enJaque, sinMovimientos) {

    if (enJaque) {
        if(sinMovimientos){
            console.log("El rey esta en jaque mate");
        }else{
            console.log("El rey esta en jaque");
        }
    }else{
        console.log("La partida sigue con normalidad");
    }
}

/**
 * Muestra de quién es el turno
 */
function mostrarTurno(turno) {
    if(turno <= 0){
        console.log("El turno es erroneo");
    }else{
        console.log(turno%2===0?"Es turno de negras":"Es turno de blancas");
    }

}
let enJaque = false;
let sinMovimientos = false;
let turno = 3123123;
// --- Ejecución ---
comprobarEstadoRey(enJaque, sinMovimientos);
mostrarTurno(turno);
