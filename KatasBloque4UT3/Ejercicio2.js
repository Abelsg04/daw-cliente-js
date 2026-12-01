// Kata 2: Analizador de Parámetros URL de Sala de Torneo (location.search) [2,0 Puntos]
// Crea la función obtenerDatosSalaTorneo(urlPrueba) que reciba una URL completa o inspeccione location.search
// (ej. 'https://chess.org/room?id=402&modo=blitz&tiempo=300'):
// • Lectura de Query String: Extrae la subcadena a partir del signo '?' utilizando métodos de String o location.search.
// • Desglose de Parámetros: Separa las parejas clave=valor utilizando split('&') y split('=').
// • Retorno: Devuelve un objeto estructurado con las claves encontradas (ej. { id: '402', modo: 'blitz', tiempo: '300' }).

function obtenerDatosSalaTorneo(urlPrueba){
    let urlpartida = urlPrueba.split('?');
    let subCad = urlpartida[1];
    let parejas = subCad.split('&');
    let datosSala={}
    for(let i=0; i<parejas.length; i++){
        let claveValor = parejas[i].split('=');
        let clave = claveValor[0];
        let valor = claveValor[1];
        datosSala[clave] = valor;
    }

    return datosSala;
}
console.log(obtenerDatosSalaTorneo('https://chess.org/room?id=402&modo=blitz&tiempo=300'))