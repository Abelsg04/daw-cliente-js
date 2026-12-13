// 2.7. Verificar si un número es primo (for + if)
// Crea un programa que pida un número y verifique si es primo.

let numero = Number(prompt("Introduce un numero"));
let esPrimo = true;

if (numero <= 1) {
    esPrimo = false;
} else {
    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            esPrimo = false;
            break;
        }
    }
}

if (esPrimo) {
    console.log(`El número ${numero} ES primo`);
} else {
    console.log(`El número ${numero} NO es primo`);
}