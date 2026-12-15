// Kata 3.3: Parámetros Rest de Torneo
// Enunciado: Escribe una función totalizarPuntos(...puntuaciones) que sume todos los argumentos pasados.

function totalizarPuntos(...puntuaciones){
    return puntuaciones.reduce((total,puntuacion) => total+puntuacion)
}
console.log(totalizarPuntos(1,2,3,4,5,6,7))