// Ejercicio 2: Monitor de Estado de Sala, Responsive y Salida Segura (BOM + Date)
// Desarrolla la función gestionarMonitorSalaTorneo(urlPrueba) que realice una auditoría integral del entorno del cliente:
//     • Desglose de Parámetros URL (location.search): A partir de urlPrueba o window.location.href (ej.
// 'http://localhost/game?sala=402&jugador=Jugador1#ronda1'), extrae los parámetros de consulta tras el signo '?' y
// construye un objeto con las parejas clave-valor (ej. { sala: '402', jugador: 'Jugador1' }).
// • Estado de Red y Registro de Pulso (navigator.onLine / Date): Comprueba si navigator.onLine es true. Genera una marca
// de tiempo con la fecha y hora actual formateada en español mediante new Date().toLocaleString('es-ES').
// • Adaptabilidad Responsive (window.innerWidth): Evalúa window.innerWidth y asigna la categoría: 'DESKTOP' (≥ 1024px),
// 'TABLET' (600px - 1023px) o 'MOBILE' (< 600px).
// • Protección de Salida Segura (confirm / location.replace): Si el jugador está fuera de línea (online === false), lanza una
// alerta de confirmación con window.confirm('Sin conexión. ¿Deseas reconectar con el Lobby?'). Si el usuario acepta, ejecuta
// la redirección limpia window.location.replace('/lobby').


const window = {
    innerWidth: 1024,
    location: { href: '' },
    replace: () => {},
    confirm: () => true
};

const navigator = {
    onLine: true
};

function gestionarMonitorSalaTorneo(urlPrueba) {
    const urlDestino = urlPrueba || window.location.href;
    const parametrosUrl = {};
    const cadenaConsulta = urlDestino.split('?')[1]?.split('#')[0] || '';
    const params = new URLSearchParams(cadenaConsulta);

    params.forEach((valor, clave) => {
        parametrosUrl[clave] = valor;
    });

    const online = navigator.onLine;
    const registroPulso = new Date().toLocaleString('es-ES');
    const ancho = window.innerWidth;

    let modoPantalla = 'MOBILE';
    if (ancho >= 1024) {
        modoPantalla = 'DESKTOP';
    } else if (ancho >= 600) {
        modoPantalla = 'TABLET';
    }

    if (!online) {
        if (window.confirm('Sin conexión. ¿Deseas reconectar con el Lobby?')) {
            window.location.replace('/lobby');
        }
    }

    return {
        parametrosUrl,
        online,
        modoPantalla,
        registroPulso
    };
}

console.log(gestionarMonitorSalaTorneo('http://localhost/game?sala=402&jugador=Jugador1#ronda1'));