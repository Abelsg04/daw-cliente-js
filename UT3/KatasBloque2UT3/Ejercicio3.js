// Ejercicio 3: Normalizador y Censor de Nombres FIDE (trim, toUpperCase, padStart) [2,0 Puntos]
// El sistema de inscripciones recibe nombres de Grandes Maestros con espacios accidentales y números de licencia de longitud variable.
// Crea la función normalizarJugadorFIDE(nombreRaw, idFIDE) que:
// • Limpieza de Espacios (0,5 pts): Elimine los espacios en blanco iniciales y finales mediante trim().
// • Normalización de Texto (0,75 pts): Convierta todo el nombre a mayúsculas sostenidas usando toUpperCase().
// • Formato FIDE ID (0,75 pts): Asegure que el código numérico de licencia tenga exactamente 8 dígitos rellenos con ceros a la
// izquierda mediante padStart(8, '0').

function normalizarJugadorFIDE(nombreRaw, idFIDE){
    let nombreRawTrim = nombreRaw.trim();
    let idFIDETrim = idFIDE.trim();
    let nombreeNormalizado = nombreRawTrim.toUpperCase()
    let idFideNormalizado = idFIDETrim.padStart(8, '0')
    return {Nombre:nombreeNormalizado, ID:idFideNormalizado}
}
let nombre = 'AbelSG203'
let idFIDE = '13123'
console.log(normalizarJugadorFIDE(nombre, idFIDE));