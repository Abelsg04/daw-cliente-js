// Kata 4: Gestor de Cookie de Última Visita FIDE (document.cookie) [2,0 Puntos]
// Crea la función registrarVisitaUsuario(fechaISO) que gestione la fecha de conexión con cookies:
// • Escritura de Cookie: Escribe en document.cookie la clave 'fide_ultima_visita' con el valor de la fecha dada
// (o la fecha actual si no se especifica) con una caducidad de 30 días (max-age=2592000) y path=/.
// • Lectura y Parseo: Crea la función obtenerUltimaVisitaCookie() que procese la cadena document.cookie separando por '; ' para extraer únicamente el
// valor de la clave 'fide_ultima_visita'.
// • Retorno: Devuelve la cadena con la fecha de la última visita encontrada o null si no existe.

function registrarVisitaUsuario(fechaISO) {
    let fecha = fechaISO;
    if (!fecha) {
        fecha = new Date().toISOString();
    }
    document.cookie = `fide_ultima_visita=${fecha}; max-age=2592000; path=/`;
}

function obtenerUltimaVisitaCookie() {
    if (!document.cookie) {
        return null;
    }

    let cookiesArray = document.cookie.split('; ');

    for (let i = 0; i < cookiesArray.length; i++) {
        let claveValor = cookiesArray[i].split('=');
        let clave = claveValor[0];
        let valor = claveValor[1];

        if (clave === 'fide_ultima_visita') {
            return valor;
        }
    }

    return null;
}
registrarVisitaUsuario('2026-12-31T23:59:59.000Z');
let ultimaVisita = obtenerUltimaVisitaCookie();
console.log(ultimaVisita);