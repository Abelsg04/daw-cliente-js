// Crea un programa que:
//
//     Guarde en un array varias jugadas (algunas repetidas).
//     Muestre cuántas veces aparece cada jugada.

const jugadas = ["1", "2", "2", "2", "1", "6", "6", "8", "9"];
const repetidos = [];
const procesadas = [];

for (let i = 0; i < jugadas.length; i++) {
    if (!procesadas.includes(jugadas[i])) {
        let contador = 0;

        for (let j = 0; j < jugadas.length; j++) {
            if (jugadas[i] === jugadas[j]) {
                contador++;
            }
        }

        procesadas.push(jugadas[i]);
        repetidos.push(`${jugadas[i]}: ${contador}`);
    }
}

console.log(repetidos);