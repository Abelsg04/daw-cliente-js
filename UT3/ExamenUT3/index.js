function inspeccionarEntornoSala(urlSimulada) {
    //--------------código aquí-------------------
    let parametrosUrl={}
    let interrogacion = urlSimulada.indexOf('?')
    let separacionParametrosUrl = urlSimulada.slice(interrogacion,parametrosUrl.length);
    let datos = separacionParametrosUrl.split('&');
    // for (let i = 0; i < datos.length; i++) {
    //     clave = datos[i].split('=');
    //     parametrosUrl = parametrosUrl[clave];
    //
    // }

    let estadoRed =navigator.onLine
    let idioma = navigator.language
    let ancho = null
    let tipoDispositivo = null
    return {
        parametrosUrl: parametrosUrl,
        anchoViewport: ancho,
        tipoDispositivo: tipoDispositivo,
        estadoRed: estadoRed,
        idioma: idioma
    };
}
const res4 = inspeccionarEntornoSala('/play?sala=FIDE_402&modo=blitz');
console.log(res4);