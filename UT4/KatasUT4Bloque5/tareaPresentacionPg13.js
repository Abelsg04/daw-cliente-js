let numeros = new Set();

while (true) {
    let entr = prompt('Introduce un numero (-1 para salir)');
    if (entr === null) {
        break;
    }

    const num = Number(entr);

    // Corregido: .trim() se aplica sobre "entr" (string), no sobre "num"
    if (entr.trim() === "" || Number.isNaN(num)) {
        alert("Por favor, introduce un número válido.");
        continue;
    }

    if (num === -1) {
        break;
    }

    if (numeros.has(num)) {
        console.log(`El numero ${num} ya esta en la lista`);
    } else {
        numeros.add(num);
        console.log(`El numero ${num} agregado en la lista`);
    }
}

// Corregido: convertir el Set a Array para ver los valores
console.log("Números registrados:", [...numeros]);
