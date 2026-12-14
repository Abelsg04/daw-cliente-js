// Kata 2: Contador de Partidas en Sesión Activa (sessionStorage) [2,0 Puntos]

// Crea la función registrarPartidaEnSesion() para llevar la cuenta de jugadas en la pestaña actual:
// • Lectura de Sesión: Consulta el valor almacenado en sessionStorage bajo la clave 'partidas_sesion'.
// • Incremento y Guardado: Si no existe, inicialízalo a 1. Si existe, convierte el valor a número entero
// mediante Number.parseInt(), incréméntalo en 1 y vuelve a guardarlo como texto.
// • Retorno: Devuelve el número entero actualizado de partidas jugadas en la sesión actual.
function registrarPartidaEnSesion(){
    let partidaEnSesion = sessionStorage.getItem('partidas_sesion')
    if(partidaEnSesion === null){
        sessionStorage.setItem('partidas_sesion','1')
    }else{
        let cuentaEnSesion = Number.parseInt(partidaEnSesion);
        cuentaEnSesion ++;
        sessionStorage.setItem('partidas_sesion',cuentaEnSesion.toString())
    }
    return sessionStorage.getItem('partidas_sesion');

}
console.log(registrarPartidaEnSesion());