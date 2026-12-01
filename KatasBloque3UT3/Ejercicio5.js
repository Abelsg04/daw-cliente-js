// Ejercicio 5: Analizador de Días de Torneo y Fin de Semana (getDay) [2,0 Puntos]

// Los torneos de ajedrez sabatinos y dominicales tienen doble sesión de partidas.

// Crea la función analizarFechaTorneo(fechaObjeto) que reciba un objeto Date y:
// 1. Determine si cae en fin de semana evaluando getDay() === 0 || getDay() === 6 (0=Domingo, 6=Sábado).
// 2. Formatee la fecha en español mediante toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).
// 3. Devuelva un mensaje con la fecha formateada indicando si es "Sesión Doble (Fin de Semana)" o "Sesión Única (Laborable)".

function analizarFechaTorneo(fechaObjeto) {
    let sesion;
    if(fechaObjeto.getDay()===0 || fechaObjeto.getDay()===6) {
        sesion="Sesion doble"
    }else{
        sesion="Sesion Unica"
    }
    fechaObjeto =fechaObjeto.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    return {sesion,fechaObjeto};
}
console.log(analizarFechaTorneo(new Date(2026, 9, 17)))