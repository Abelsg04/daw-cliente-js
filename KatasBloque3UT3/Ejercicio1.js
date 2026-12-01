// Ejercicio 1: Formateador de Reloj Digital FIDE (toLocaleTimeString) [2,0 Puntos]
// En los torneos FIDE, las pantallas de los relojes digitales deben mostrar la hora en formato estricto de dos dígitos por
// componente "HH:MM:SS".
// Crea la función formatearRelojFide(fechaObjeto) que reciba un objeto Date (o una cadena convertible) y devuelva una
// cadena con la hora en formato de 24 horas "HH:MM:SS". Asegúrate de rellenar con ceros a la izquierda mediante
// String().padStart(2, '0') o la configuración regional toLocaleTimeString('es-ES').
function formatearRelojFide(fechaObjeto){
    let horas = fechaObjeto.getHours().toString().padStart(2, '0');
    let minutos = fechaObjeto.getMinutes().toString().padStart(2, '0');
    let segundos = fechaObjeto.getSeconds().toString().padStart(2, '0');
    return `${horas}:${minutos}:${segundos}`;
}

console.log(formatearRelojFide(new Date(2026, 9, 15, 9, 5, 3)))
console.log(formatearRelojFide(new Date(2026, 9, 15, 17, 30, 0)))