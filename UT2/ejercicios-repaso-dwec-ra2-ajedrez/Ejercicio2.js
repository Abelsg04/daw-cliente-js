// Ejercicio 2 [Integrador]: Bucle Anidado y Conteo de Casillas por Color
// Enunciado: Crea un script que simule el recorrido del tablero 8x8 mediante dos bucles for anidados.
// 1. Usa las variables fila (de 1 a 8) y columna (de 1 a 8).
// 2. Utiliza la condición de paridad (fila + columna) % 2 === 0 para identificar las casillas claras y oscuras.
// 3. Cuenta cuántas casillas claras y cuántas oscuras hay en total usando asignación compuesta (+= 1).
// 4. Muestra por consola el resultado final comprobando que ambas suman 32 casillas.

let contadorClaras=0;
let contadorOscuras = 0;
const COLUMNAS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
for (let fila = 8 ; fila >= 1; fila--) {
    for(let i = 1; i <= 8; i++) {
        let letra= COLUMNAS[i-1];
        if((fila +i)%2===0){
            contadorOscuras++;
            console.log(`${letra}${fila} oscura`);
        }else{
            contadorClaras++;
            console.log(`${letra}${fila} clara`);
        }
    }
}
console.log(`Total de casillas claras: ${contadorClaras}`);
console.log(`Total de casillas oscuras: ${contadorOscuras}`);