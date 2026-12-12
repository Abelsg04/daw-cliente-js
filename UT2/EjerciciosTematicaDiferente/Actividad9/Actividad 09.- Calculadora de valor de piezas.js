function calcularValorPiezas(tablero){
    let contador = 0;
    for(let i = 0; i < tablero.length; i++){
        switch(tablero[i]){
            case "♕":
                contador+=9;
                break;
            case "♖":
                contador+=5;
                break;
            case "♙":
                contador+=1;
                break;
            case "♘":
            case "♗":
                contador+=9;
                break;
            case "♔":
        }
    }
    return contador;
}
function compararJugadores(jugadorA, jugadorB){
    if(jugadorA>jugadorB){
        return `El jugador A tiene ventaja con ${jugadorA} puntos frente a los ${jugadorB} puntos del jugador B`;
    }else if(jugadorA<jugadorB){
        return `El jugador B tiene ventaja con ${jugadorB} puntos frente a los ${jugadorA} puntos del jugador A`;
    }else{
        return "Los jugadores van empatados";
    }
}
let jugador1 =["♕", "♖", "♙", "♘"];
let jugador2 =["♕", "♖", "♙"];

console.log(calcularValorPiezas(jugador2));
console.log(compararJugadores((calcularValorPiezas(jugador2)),(calcularValorPiezas(jugador1))));
