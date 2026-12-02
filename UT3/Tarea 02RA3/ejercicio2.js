// Ejercicio 2: Monitor de Estado de Sala, Responsive y Salida Segura (BOM + Date)
//  Desarrolla la función gestionarMonitorSalaTorneo(urlPrueba) que realice una auditoría integral del entorno del cliente:
//      • Desglose de Parámetros URL (location.search): A partir de urlPrueba o window.location.href (ej.
//      'http://localhost/game?sala=402&jugador=Jugador1#ronda1'), extrae los parámetros de consulta tras el signo '?' y
//      construye un objeto con las parejas clave-valor (ej. { sala: '402', jugador: 'Jugador1' }).
//      • Estado de Red y Registro de Pulso (navigator.onLine / Date): Comprueba si navigator.onLine es true. Genera una marca
//      de tiempo con la fecha y hora actual formateada en español mediante new Date().toLocaleString('es-ES').
//      • Adaptabilidad Responsive (window.innerWidth): Evalúa window.innerWidth y asigna la categoría: 'DESKTOP' (≥ 1024px),
//      'TABLET' (600px - 1023px) o 'MOBILE' (< 600px).
//      • Protección de Salida Segura (confirm / location.replace): Si el jugador está fuera de línea (online === false), lanza una
//      alerta de confirmación con window.confirm('Sin conexión. ¿Deseas reconectar con el Lobby?'). Si el usuario acepta, ejecuta
//      la redirección limpia window.location.replace('/lobby').

// Salida de retorno esperada:
// { parametrosUrl: { sala: '402', jugador: 'Jugador1' }, online: true, modoPantalla: 'DESKTOP',
//     registroPulso: '18/10/2026, 14:00:00' }

function gestionarMonitorSalaTorneo(urlPrueba) {
    let parametrosUrl = {};
    let url = urlPrueba || window.location.href;
    let indiceInterrogacion = url.indexOf('?');

    if (indiceInterrogacion !== -1) {
        let despuesInterrogacion = url.substring(indiceInterrogacion + 1);
        let indiceAlmohadilla = despuesInterrogacion.indexOf('#');

        let soloParametros = despuesInterrogacion;
        if (indiceAlmohadilla !== -1) {
            soloParametros = despuesInterrogacion.substring(0, indiceAlmohadilla);
        }

        let parejas = soloParametros.split('&');
        for (let i = 0; i < parejas.length; i++) {
            let claveValor = parejas[i].split('=');
            parametrosUrl[claveValor[0]] = claveValor[1];
        }
    }

    let estaConectado = navigator.onLine;
    let fechaActual = new Date();
    let registroPulso = fechaActual.toLocaleDateString('es-ES') + ", " + fechaActual.toLocaleTimeString('es-ES');

    let ancho = window.innerWidth;
    let modoPantalla = "";

    if (ancho >= 1024) {
        modoPantalla = 'DESKTOP';
    } else if (ancho >= 600) {
        modoPantalla = 'TABLET';
    } else {
        modoPantalla = 'MOBILE';
    }

    if (estaConectado === false) {
        let reconectar = window.confirm('Sin conexión. ¿Deseas reconectar con el Lobby?');
        if (reconectar) {
            window.location.replace('/lobby');
        }
    }

    return {
        parametrosUrl: parametrosUrl,
        online: estaConectado,
        modoPantalla: modoPantalla,
        registroPulso: registroPulso
    };
}
let resultado = gestionarMonitorSalaTorneo('http://localhost/game?sala=402&jugador=Jugador1#ronda1');
console.log(resultado);
