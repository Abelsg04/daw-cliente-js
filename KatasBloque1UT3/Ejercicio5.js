// Ejercicio 5: Selector Aleatorio de Aperturas para Bot (Math.random & Math.floor) [2,0 Puntos]
// Un bot de ajedrez debe seleccionar aleatoriamente una variante de apertura dentro de un catálogo de opciones.
// Crea la función seleccionarAperturaAleatoria(listaAperturas, minIndice, maxIndice) que:

// • Validación de Entrada: Comprueba que listaAperturas sea un array no vacío y que los índices sean válidos.

// • Generador de Enteros Aleatorios en Rango: Genera un entero aleatorio contenido en el rango cerrado
//     [minIndice, maxIndice] utilizando la fórmula Math.floor(Math.random() * (max - min + 1)) + min.

// • Selección y Retorno: Selecciona la apertura ubicada en el índice generado y devuelve un objeto con { indice: number, apertura: string }.
function seleccionarAperturaAleatoria(listaAperturas, minIndice, maxIndice){
    let mensaje =""
    if (listaAperturas.length > 0 && minIndice >= 0 && maxIndice >= minIndice && maxIndice <= listaAperturas.length-1) {
        let indice = Math.floor(Math.random() * (maxIndice - minIndice+1) + minIndice)
        let apertura = listaAperturas[indice]
        return {indice, apertura}
    }
    mensaje="Los datos introducidos son incorrectos"
    return mensaje
}
let min = 1;
let max = 3;
let misAperturas = [
    "Defensa Siciliana",
    "Apertura Española",
    "Gambito de Reina",
    "Defensa Francesa",
    "Apertura Italiana"
];
console.log(seleccionarAperturaAleatoria(misAperturas, min, max));
console.log(seleccionarAperturaAleatoria(misAperturas, 8, 10));