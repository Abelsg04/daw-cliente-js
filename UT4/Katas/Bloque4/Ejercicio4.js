// Kata 4.4: Herencia de RelojEspecial
// Enunciado: Crea RelojFischer heredando de RelojBase e introduciendo la propiedad incremento.

class RelojBase{
    constructor(hora,minuto,segundo){
        this.hora = hora;
        this.minuto = minuto;
        this.segundo = segundo;
    }
}
class RelojFischer extends RelojBase{
    constructor(hora,minuto,segundo,incremento) {
        super(hora, minuto, segundo);
        this.incremento = incremento;
    }
}



// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

const relojPartida = new RelojFischer(1, 30, 0, 30); // 1h 30m 0s + 30s de incremento

console.log("Hora:", relojPartida.hora);             // 1
console.log("Minuto:", relojPartida.minuto);         // 30
console.log("Segundo:", relojPartida.segundo);       // 0
console.log("Incremento:", relojPartida.incremento); // 30