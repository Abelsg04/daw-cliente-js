// Kata 4.3: Getters y Setters de ELO
// Enunciado: Implementa un getter y setter para validar que el ELO sea siempre mayor a 1000.


class Jugador{
    constructor(nombre,elo){
        this.nombre=nombre;
        this._elo=elo;
    }
    get elo(){
        return this._elo;
    }
    set elo(eloNuevo){
        if(eloNuevo>1000){
            this._elo = eloNuevo;
        }else{
            console.log("Tiene que ser mayor a 1000")
        }

    }
}

// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

const jugador1 = new Jugador("Magnus Carlsen", 2830);

// 1. Comprobar lectura inicial con el getter
console.log("ELO inicial:", jugador1.elo); // Esperado: 2830

// 2. Probar cambio válido (mayor a 1000)
jugador1.elo = 2850;
console.log("ELO tras subida válida (2850):", jugador1.elo); // Esperado: 2850

// 3. Probar caso límite inválido (exactamente 1000, debe rechazarse)
jugador1.elo = 1000;
console.log("ELO tras intentar asignar 1000:", jugador1.elo); // Esperado: sigue en 2850

// 4. Probar caso inválido (menor a 1000, debe rechazarse)
jugador1.elo = 850;
console.log("ELO tras intentar asignar 850:", jugador1.elo); // Esperado: sigue en 2850
