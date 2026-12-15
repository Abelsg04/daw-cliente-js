// Kata 5.5: Patrón Module para Registro FIDE
// Enunciado: Crea un módulo FIDERegistry con métodos públicos y estado privado mediante closure.

const FIDERegistry = (function () {
    let jugadores = [];

    function buscarIndice(idFide) {
        return jugadores.findIndex(j => j.id === idFide);
    }

    return {
        registrarJugador: function (id, nombre, elo) {
            if (buscarIndice(id) !== -1) {
                console.log(`El jugador con ID ${id} ya está registrado.`);
                return;
            }
            jugadores.push({ id, nombre, elo });
        },

        obtenerJugadores: function () {
            return [...jugadores];
        },

        buscarPorId: function (id) {
            return jugadores.find(j => j.id === id) || null;
        },

        eliminarJugador: function (id) {
            jugadores = jugadores.filter(j => j.id !== id);
        }
    };
})();

// === BATERÍA DE COMPROBACIONES (Generada por IA) ===
FIDERegistry.registrarJugador(1503014, "Magnus Carlsen", 2830);
FIDERegistry.registrarJugador(2016192, "Hikaru Nakamura", 2794);
FIDERegistry.registrarJugador(1503014, "Magnus Duplicado", 2830);

console.log("Registro FIDE:", FIDERegistry.obtenerJugadores());
console.log("Búsqueda por ID:", FIDERegistry.buscarPorId(2016192));

FIDERegistry.eliminarJugador(2016192);
console.log("Tras eliminar a Hikaru:", FIDERegistry.obtenerJugadores());
console.log("Acceso directo a variable privada:", FIDERegistry.jugadores);