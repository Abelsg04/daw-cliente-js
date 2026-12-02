function iniciarSesionSalaTorneo(urlPrueba, minutosExpiracion) {
    let inicio = urlPrueba.indexOf('?');
    let stringParametros = urlPrueba.slice(inicio + 1);
    let parejas = stringParametros.split('&');

    let id = '';
    let jugador = '';
    let elo = '';

    for (let i = 0; i < parejas.length; i++) {
        let claveValor = parejas[i].split('=');
        if (claveValor[0] === 'id') {
            id = claveValor[1];
        }
        if (claveValor[0] === 'jugador') {
            jugador = claveValor[1];
        }
        if (claveValor[0] === 'elo') {
            elo = claveValor[1];
        }
    }

    let objetoSesion = {
        id: id,
        jugador: jugador,
        elo: Number(elo),
        loginTime: Date.now()
    };

    sessionStorage.setItem('fide_sesion_activa', JSON.stringify(objetoSesion));

    let ancho = window.innerWidth;
    let alto = window.innerHeight;

    setTimeout(function() {
        sessionStorage.removeItem('fide_sesion_activa');
        window.location.replace('/lobby');
    }, minutosExpiracion * 60 * 1000);

    return objetoSesion;
}