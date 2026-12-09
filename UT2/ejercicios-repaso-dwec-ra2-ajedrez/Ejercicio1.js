// Ejercicio 1 [Integrador]: Validador de Material y Estado de Enroque
// Enunciado: Un jugador blanco tiene 1 Rey (♔), 1 Torre (♖) y 2 Peones (♙). El rival negro tiene 1 Rey (♚)
// y 1 Dama (♛).

// 1. Declara constantes con los valores materiales: Peón=1, Torre=5, Dama=9.
// 2. Calcula el total de puntos de cada bando usando operadores aritméticos.
// 3. Usa un operador ternario para determinar qué bando tiene ventaja material y guárdalo en una variable mensajeVentaja.
// 4. Mediante una estructura if con operadores lógicos (&&, !), verifica si las blancas pueden enrocar
// (condiciones: reyMovido === false, torreMovida === false y enJaque === false).

const Peon= 1;
const Torre= 5;
const Dama = 9;

const puntosBlancas = Torre + 2*Peon;
const puntosNegras = Dama;

const mensajeVentaja = (puntosNegras>puntosBlancas) ? `Ventaja de negras +${puntosNegras-puntosBlancas}`: `Ventaja de blancas ${puntosBlancas-puntosNegras}`;
console.log(mensajeVentaja);
let reyMovido = false;
let torreMovida = false;
let enJaque=false;
let enroque = false;
if(!reyMovido&&!torreMovida&&!enJaque){
    enroque = true;
    console.log(`Las blancas pueden enrocar`);
}else{
    console.log(`Las blancas no pueden enrocar`);
}