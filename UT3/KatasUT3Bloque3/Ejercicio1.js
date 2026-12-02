// Ejercicio 1: Formateador de Reloj Digital FIDE (toLocaleTimeString) [2,0 Puntos]
// En los torneos FIDE, las pantallas de los relojes digitales deben mostrar la hora en formato estricto de dos dígitos por
// componente "HH:MM:SS".
// Crea la función formatearRelojFide(fechaObjeto) que reciba un objeto Date (o una cadena convertible) y devuelva una
// cadena con la hora en formato de 24 horas "HH:MM:SS". Asegúrate de rellenar con ceros a la izquierda mediante
// String().padStart(2, '0') o la configuración regional toLocaleTimeString('es-ES').
console.log(formatearRelojFide(new Date(2026, 9, 15, 9, 5, 3)));
console.log(formatearRelojFide(new Date(2026, 9, 15, 17, 30, 0))); // "17:30:00"
function formatearRelojFide(fechaObjeto){
    const horas = String(fechaObjeto.getHours()).padStart(2, '0');
    const minutos = String(fechaObjeto.getMinutes()).padStart(2, '0');
    const segundos = String(fechaObjeto.getSeconds()).padStart(2, '0');
    return `${horas}:${minutos}:${segundos}`;
}

// Ejercicio 2: Calculadora de Edad de Grandes Maestros (getFullYear, getMonth, getDate) [2,0 Puntos]
// Para inscribir a los ajedrecistas en categorías juveniles o veteranos FIDE, necesitamos conocer su edad exacta en años
// cumplidos.
// Crea la función calcularEdadGM(fechaNacimientoStr) que reciba una fecha de nacimiento en formato ISO (ej. '1990-10-25')
// y devuelva la edad exacta en años cumplidos a la fecha actual del sistema. Debe comprobar si el jugador ya ha celebrado
// su cumpleaños en el año en curso (comparando el mes y el día) y restar 1 año si aún no los ha cumplido.
console.log(calcularEdadGM('1990-05-12')); // Devuelve: 36 (ya cumplidos en mayo)
console.log(calcularEdadGM('1990-12-25')); // Devuelve: 35 (aún no los ha cumplido en octubre)
function calcularEdadGM(fechaNacimiento){
    const fechaActual = new Date();
    const anioActual = fechaActual.getFullYear();
    const mesActual = fechaActual.getMonth()+1;
    const diaActual = fechaActual.getDate();
    const fechaGM = fechaNacimiento.split('-');
    const anioNacimiento = Number(fechaGM[0]);
    const mesNacimiento = Number(fechaGM[1]);
    const diaNacimiento = Number(fechaGM[2]);
    let edad = anioActual - anioNacimiento;
    const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    const nombreMes = meses[mesNacimiento - 1];
    if (mesActual < mesNacimiento || (mesActual === mesNacimiento && diaActual < diaNacimiento)) {
        edad = edad - 1;
        return `${edad} (aún no los ha cumplido en ${nombreMes})`;
    } else {
        return `${edad} (ya cumplidos en ${nombreMes})`;
    }
}