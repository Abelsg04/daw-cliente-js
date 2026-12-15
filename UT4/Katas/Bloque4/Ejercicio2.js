// Kata 4.2: Clase PiezaAjedrez Base
// Enunciado: Crea la clase PiezaAjedrez con constructor(tipo, color) y método mover(casilla).


class PiezaAjedrez{
    constructor(tipo,color){
        this.tipo = tipo;
        this.color= color;
    }
    mover(casilla){
        console.log(casilla);
    }
}

// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

// 1. Creamos dos piezas distintas usando el molde 'new PiezaAjedrez'
const caballoBlanco = new PiezaAjedrez("Caballo", "Blanco");
const damaNegra = new PiezaAjedrez("Dama", "Negro");

// 2. Comprobamos sus propiedades guardadas
console.log("Pieza 1:", caballoBlanco.tipo, "-", caballoBlanco.color);
console.log("Pieza 2:", damaNegra.tipo, "-", damaNegra.color);

// 3. Llamamos al método mover() de cada instancia
caballoBlanco.mover("f3"); // Caballo (Blanco) se mueve a f3
damaNegra.mover("h4");     // Dama (Negro) se mueve a h4