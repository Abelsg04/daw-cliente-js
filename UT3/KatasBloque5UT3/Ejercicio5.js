// Kata 5: Limpiador y Buscador de Claves Expiradas o Temporales [2,0 Puntos]
// Crea la función limpiarClavesTemporales() que realice mantenimiento sobre localStorage:
// • Recorrido de Claves: Obtén el total de claves con localStorage.length e itera sobre ellas.
// • Identificación de Temporales: Identifica todas las claves que comiencen por el prefijo 'temp_' o 'tmp_' mediante startsWith().
// • Borrado y Purga: Elimina cada clave temporal identificada utilizando localStorage.removeItem(clave).
// • Retorno: Devuelve el número entero de claves temporales eliminadas durante la limpieza.

function limpiarClavesTemporales() {
    let eliminadas = 0;

    for (let i = localStorage.length - 1; i >= 0; i--) {
        let clave = localStorage.key(i);

        if (clave.startsWith('temp_') || clave.startsWith('tmp_')) {
            localStorage.removeItem(clave);
            eliminadas++;
        }
    }

    return eliminadas;
}

localStorage.setItem('usuario', 'Juan');
localStorage.setItem('temp_partida', '1234');
localStorage.setItem('tmp_chat', 'hola');
localStorage.setItem('tema_tablero', 'madera');

let cantidadBorradas = limpiarClavesTemporales();
console.log(cantidadBorradas);