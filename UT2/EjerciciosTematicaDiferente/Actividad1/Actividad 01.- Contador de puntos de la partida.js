// Imagina que estás programando un contador de puntos para una partida de ajedrez:
//     La dama (♕) vale 9 puntos.
//     La torre (♖) vale 5 puntos.
//     El caballo (♘) vale 3 puntos.
//     El peón (♙) vale 1 punto.

//     Pasos a realizar:
//     Empieza con los puntos de blancas y negras en 0.
//     Usa asignación y aritmética para sumar los puntos cuando se captura una pieza.
//     Usa comparación para decidir quién va ganando.
//     Muestra el resultado por consola.

//     Retos opcionales (implican investigación)
//     Añadir un contador de jugadas con += 1 y usar % para saber de quién es el turno.
//     Implementar una función capturar(pieza, color) que sume automáticamente los puntos según el valor de la pieza capturada.
//     Usar === para comprobar si alguien ha llegado a 10 puntos exactos y mostrar un mensaje especial.
function capturar(pieza,color){
    pieza = pieza.trim().toUpperCase();
    color = color.trim().toUpperCase();
    const PUNTOSDAMA = 9;
    const PUNTOSTORRE = 5;
    const PUNTOSCABALLO = 3;
    const PUNTOSPEON = 1;


    if(color === 'BLANCAS'){
        if (pieza === 'PEON'){
            puntosBlancas += PUNTOSPEON;
        }else if(pieza === 'CABALLO'){
            puntosBlancas += PUNTOSCABALLO;
        }else if(pieza === 'TORRE'){
            puntosBlancas += PUNTOSTORRE;
        }else if(pieza === 'DAMA'){
            puntosBlancas += PUNTOSDAMA;
        }else{
            console.log("Pieza no reconocida")
        }
    }else if(color === 'NEGRAS'){
        if (pieza === 'PEON'){
            puntosNegras += PUNTOSPEON;
        }else if(pieza === 'CABALLO'){
            puntosNegras += PUNTOSCABALLO;
        }else if(pieza === 'TORRE'){
            puntosNegras += PUNTOSTORRE;
        }else if(pieza === 'DAMA'){
            puntosNegras += PUNTOSDAMA;
        }else{
            console.log("Pieza no reconocida")
        }
    }else{
        console.log("Color no reconocido")
    }

}
let puntosBlancas = 0;
let puntosNegras = 0;
let salida = true;
let cont=0;
while (salida) {
    console.log(`Jugada numero: ${cont+=1}`);

    let turno = cont % 2 === 0 ? "Turno de Negras" : "Turno de blancas";
    console.log(turno);

    console.log(`Puntos de las blancas: ${puntosBlancas}`)
    console.log(`Puntos de las negras: ${puntosNegras}`);

    if (puntosBlancas > puntosNegras){
        console.log("Las blancas van ganando");
    }else if(puntosBlancas < puntosNegras){
        console.log("Las negras van ganando");
    }else{
        console.log("Empate");
    }

    let pieza = prompt("Que pieza has capturado?")
    if (pieza === null || pieza.toLowerCase() === 'salir') {
        salida = false;
        break;
    }

    let color = prompt("¿Quién ha capturado la pieza? (blancas / negras)");
    if (color === null) {
        salida = false;
        break;
    }
    if(puntosBlancas===10 || puntosNegras===10){
        console.log("Alguien a alcanzado 10 puntos exactos")
    }

}