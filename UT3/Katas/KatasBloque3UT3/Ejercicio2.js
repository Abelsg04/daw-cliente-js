// Ejercicio 2: Calculadora de Edad de Grandes Maestros (getFullYear, getMonth, getDate) [2,0 Puntos]
// Para inscribir a los ajedrecistas en categorías juveniles o veteranos FIDE, necesitamos conocer su edad exacta en años
// cumplidos.
// Crea la función calcularEdadGM(fechaNacimientoStr) que reciba una fecha de nacimiento en formato ISO (ej. '1990-10-25')
// y devuelva la edad exacta en años cumplidos a la fecha actual del sistema. Debe comprobar si el jugador ya ha celebrado
// su cumpleaños en el año en curso (comparando el mes y el día) y restar 1 año si aún no los ha cumplido.

function calcularEdadGM(fechaNacimientoStr) {
    let mensaje=""

    const arrayFecha  = fechaNacimientoStr.split("-");
    const fechaActual= new Date();
    const mesActual = fechaActual.getMonth()
    const diaActual = fechaActual.getDay()
    let edad = fechaActual.getFullYear() - arrayFecha[0]
    if (arrayFecha[1] > mesActual && arrayFecha[2] > diaActual) {
        edad -=1
        mensaje= `Aun no ha cumplido años`
    }else{
        mensaje='Ya ha cumplido años'
    }
    return {Edad:edad,Mensaje:mensaje}
}
console.log(calcularEdadGM('1990-05-12'))
console.log(calcularEdadGM('1990-12-25'))