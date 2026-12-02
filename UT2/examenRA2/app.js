// Bloque 1

const INCREMENTO = 3;
let tiempoBlancas = 300;
let jugada =15;
tiempoBlancas -= 12;
tiempoBlancas += INCREMENTO;
let turnoJugada = (jugada % 2!==0) ? 'Blancas' : 'Negras'
let estadoReloj = (tiempoBlancas<60) ? 'Apuro de tiempo' : 'Normal'
let informe = `
====INFORME Blancas====
Tiempo restante: ${tiempoBlancas} del tipo ${typeof tiempoBlancas}
Turno: ${turnoJugada}
`
console.log(informe);

// Bloque 2

let pieza = 'torre'
let eloJugador = 2350
switch (pieza) {
    case 'peon':
        console.log("Soy un peon")
        break;
    case 'alfil':
        console.log("Soy un alfil")
        break;
    case 'caballo':
        console.log("Soy un caballo")
        break;
    case 'torre':
        console.log("Soy una torre")
        break;
    case 'reina':
        console.log("Soy una reina")
        break;
    case 'rey':
        console.log("Soy un rey")
        break;
    default:
        console.log("La pieza no es valida")
}
let categoriaFide = (eloJugador>=2500) ? 'Gran Maestro' : 'Candidato/Amateur'

// Bloque 3

let cuotaPagada=true;
// let eloJugador =1950     ->      Lo dejo comentado por que ya estaba creada antes y no importa cambiarla o no ya que sigue siendo mas de 1800
let esSocioClub =false;
let sancionActiva = false;
if (cuotaPagada && (eloJugador>=1800 || esSocioClub) && !sancionActiva) {
    console.log('ACEPTADA')
}else{
    console.log('RECHAZADA')
}

// Bloque 04

const TAMANO_CASILLA_ANCHO = 3;
const TAMANO_CASILLA_ALTO = 1;
const ASCII_LLENO ="\u2588\u2588\u2588";
const ASCII_VACIO = "   ";
let tableroCompleto = "";
const letras = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const numeros = [8,7,6,5,4,3,2,1];
    tableroCompleto += ASCII_VACIO;
for (const letra of letras) {
    tableroCompleto += ` ${letra} `
}
tableroCompleto += "\n";
for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 10; j++) {
        if( j=== 0 || j===9){
            tableroCompleto += ` ${numeros[i]} `;
            continue;
        }
        if((j+i) % 2 !== 0) {
            tableroCompleto += `${ASCII_VACIO}`;
        }else{
            tableroCompleto += `${ASCII_LLENO}`;
        }
    }
    tableroCompleto += `\n`;
}
tableroCompleto += ASCII_VACIO;
for (const letra of letras) {
    tableroCompleto += ` ${letra} `
}

console.log(tableroCompleto);