// Kata 5.3: Patrón Factory de Piezas
// Enunciado: Implementa PiezaFactory.crearPieza(tipo, color) devolviendo un objeto formateado.

const PiezaFactory = {
    crearPieza(tipo, color) {
        return {
            tipo: tipo,
            color: color,
            descripcion: `${tipo} de color ${color}`
        };
    }
};

const torre = PiezaFactory.crearPieza("Torre", "Blanco");
const alfil = PiezaFactory.crearPieza("Alfil", "Negro");

console.log(torre); // { tipo: 'Torre', color: 'Blanco', descripcion: 'Torre de color Blanco' }
console.log(alfil); // { tipo: 'Alfil', color: 'Negro', descripcion: 'Alfil de color Negro' }