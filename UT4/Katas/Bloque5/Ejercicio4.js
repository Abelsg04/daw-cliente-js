// Kata 5.4: Patrón Singleton de MotorLógico
// Enunciado: Crea la clase MotorAjedrez que garantice la existencia de una única instancia.

class MotorAjedrez{
    static instancia=null;
    constructor(nivel=20){
        if(MotorAjedrez.instancia){
            return MotorAjedrez.instancia;
        }
        this.nivel=nivel;
        this.estado="Listo para analizar";
        MotorAjedrez.instancia=this;
    }
    static obtenerInstancia(){
        if(!MotorAjedrez.instancia){
            MotorAjedrez.instancia = new MotorAjedrez();
        }
        return MotorAjedrez.instancia;
    }
}

// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

// 1. Creamos la primera instancia con nivel 20
const motor1 = new MotorAjedrez(20);
console.log("Motor 1:", motor1);

// 2. Intentamos crear una segunda instancia diferente (nivel 5)
const motor2 = new MotorAjedrez(5);
console.log("Motor 2:", motor2); // Sigue teniendo nivel 20 porque devolvió motor1

// 3. Comprobamos si ambos apuntan exactamente al mismo objeto en memoria
console.log("¿Son la misma instancia?:", motor1 === motor2); // true

// 4. Si cambiamos algo en motor2, también cambia en motor1
motor2.estado = "Analizando jugada...";
console.log("Estado desde motor1:", motor1.estado); // "Analizando jugada..."