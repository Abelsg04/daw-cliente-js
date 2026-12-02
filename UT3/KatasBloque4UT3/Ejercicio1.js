// Kata 1: Detector de Capacidades de Pantalla y Responsive (window.innerWidth / innerHeight) [2,0 Puntos]
// Crea la función evaluarDimensionesTablero() que inspeccione las dimensiones del viewport de la ventana actual:
// • Lectura de Viewport: Obtén window.innerWidth y window.innerHeight.
// • Modo de Visualización: Determina si el ancho es superior a 1024px ('DESKTOP'), entre 600px y 1024px ('TABLET'), o inferior a 600px ('MOBILE').
// • Orientación: Evalúa si innerWidth > innerHeight ('LANDSCAPE') o no ('PORTRAIT').
// • Retorno: Devuelve un objeto con las propiedades ancho, alto, modo y orientacion.

function evaluarDimensionesTablero(){
    const width = window.innerWidth;
    const height = window.innerHeight;
    let dispositivo;
    let orientacion;
    if(width > 1024){
        dispositivo = 'DESKTOP'
    }else if(width <= 1024 && width >= 600){
        dispositivo = 'TABLET'
    }else{
        dispositivo = 'MOBILE'
    }
    if(width > height){
        orientacion = 'LANDSCAPE'
    }else{
        orientacion = 'PORTRAIT'
    }
    return {Ancho: width, Alto:height, Dispositivo:dispositivo, Orientacion:orientacion};
}

console.log(evaluarDimensionesTablero());