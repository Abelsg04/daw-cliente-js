// Kata 4.5: Método Estático de Comparación
// Enunciado: Agrega un método estático compararElo(j1, j2) a la clase Jugador que devuelva el de mayor ELO.
class Jugador{
    constructor(nombre,elo){
        this.nombre=nombre;
        this.elo=elo;
    }
    static compararElo(j1,j2){
        return j1.elo >= j2.elo ? j1 : j2;
    }
}
// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

const magnus = new Jugador("Magnus Carlsen", 2830);
const hikaru = new Jugador("Hikaru Nakamura", 2794);

// Recuerda: los métodos static se llaman desde la CLASE (Jugador), no desde las instancias
const mejorJugador = Jugador.compararElo(magnus, hikaru);

console.log("Jugador con mayor ELO:", mejorJugador);
// Resultado esperado: Jugador { nombre: 'Magnus Carlsen', elo: 2830 }