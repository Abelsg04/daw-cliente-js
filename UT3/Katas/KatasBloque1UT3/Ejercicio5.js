// Ejercicio 5: Selector Aleatorio de Aperturas para Bot (Math.random & Math.floor) [2,0 Puntos]
// Un bot de ajedrez debe seleccionar aleatoriamente una variante de apertura dentro de un catálogo de opciones.
// Crea la función seleccionarAperturaAleatoria(listaAperturas, minIndice, maxIndice) que:

// • Validación de Entrada: Comprueba que listaAperturas sea un array no vacío y que los índices sean válidos.

// • Generador de Enteros Aleatorios en Rango: Genera un entero aleatorio contenido en el rango cerrado
//     [minIndice, maxIndice] utilizando la fórmula Math.floor(Math.random() * (max - min + 1)) + min.

// • Selección y Retorno: Selecciona la apertura ubicada en el índice generado y devuelve un objeto con { indice: number, apertura: string }.
function seleccionarAperturaAleatoria(listaAperturas, minIndice, maxIndice){
    if (!Array.isArray(listaAperturas) || listaAperturas.length === 0) {
        return { indice: null, apertura: null };
    }
    if (Number.isNaN(minIndice)|| !Number.isInteger(minIndice)||Number.isNaN(maxIndice)|| !Number.isInteger(maxIndice)){
        return {indice:null, apertura:null};
    }
    if(minIndice > maxIndice){
        return {indice:null, apertura:null};
    }
    if(minIndice <0||maxIndice >= listaAperturas.length){
        return {indice:null, apertura:null};
    }
    let numApertura = Math.floor(Math.random() * (maxIndice - minIndice + 1)) + minIndice;
    let apertura = listaAperturas[numApertura];
    return { indice: numApertura, apertura: apertura };
}
// --- BATERÍA DE PRUEBAS PARA seleccionarAperturaAleatoria ---

const aperturas = [
    "Defensa Siciliana",    // índice 0
    "Gambito de Dama",      // índice 1
    "Apertura Española",    // índice 2
    "Defensa Francesa",     // índice 3
    "Apertura Italiana"     // índice 4
];

// 1. Rango válido parcial (índices del 1 al 3: Gambito de Dama, Española o Francesa)
console.log("1. Rango parcial (1 a 3):", seleccionarAperturaAleatoria(aperturas, 1, 3));
// Esperado: { indice: (1, 2 o 3), apertura: "..." }

// 2. Rango de un único elemento (minIndice === maxIndice)
console.log("2. Índice único (2 a 2):", seleccionarAperturaAleatoria(aperturas, 2, 2));
// Esperado: { indice: 2, apertura: "Apertura Española" }

// 3. Prueba de estrés (10 ejecuciones entre 0 y 4 para comprobar que nunca sale undefined)
console.log("3. Prueba de repetición (0 a 4):");
for (let i = 0; i < 10; i++) {
    console.log(`   Intento ${i + 1}:`, seleccionarAperturaAleatoria(aperturas, 0, 4));
}

// --- PRUEBAS DE VALIDACIÓN DE ERRORES ---
// (Nota: según cómo manejes el error en tu código, devolverá null, false o lanzará un Error)

// 4. Array vacío
console.log("4. Array vacío:", seleccionarAperturaAleatoria([], 0, 0));

// 5. No es un array
console.log("5. Entrada no array:", seleccionarAperturaAleatoria("Siciliana", 0, 0));

// 6. Índice mínimo negativo
console.log("6. minIndice negativo (-1):", seleccionarAperturaAleatoria(aperturas, -1, 2));

// 7. Índice máximo fuera de rango (>= length)
console.log("7. maxIndice fuera de rango (5):", seleccionarAperturaAleatoria(aperturas, 0, 5));

// 8. Rango invertido (minIndice > maxIndice)
console.log("8. Rango invertido (3 a 1):", seleccionarAperturaAleatoria(aperturas, 3, 1));

