// Kata 3.4: Closure de Contador de Movimientos
// Enunciado: Crea un closure crearContadorJugadas() que incremente en 1 cada vez que se invoque.

function crearContador() {
    let cuenta = 0;

    return function () {
        cuenta++;
        return cuenta;
    };
}
const contador = crearContador();
console.log(contador());
console.log(contador());
