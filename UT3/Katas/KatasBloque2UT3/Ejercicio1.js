// Ejercicio 1: Validador y Extractor de Posición FEN (split, includes, startsWith) [2,0 Puntos]
// Una cadena FEN (Forsyth-Edwards Notation) representa el estado de una partida en 6 campos separados por espacio (ej.
// 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'). Crea la función analizarFEN(cadenaFEN) que:
// • Validación Básica (0,5 pts): Verifique que el parámetro sea un string no vacío y contenga espacios empleando includes(' ').
// • Desglose de Campos (0,5 pts): Divida la cadena en sus 6 bloques usando split(' ').
// • Comprobación de Turno (0,5 pts): Verifique con startsWith('w') o startsWith('b') qué bando mueve.
// • Filas del Tablero (0,5 pts): Extraiga el primer bloque (disposición de piezas) y divídelo en las 8 filas utilizando split('/'), devolviendo un objeto con la información.

function analizarFEN(cadenaFEN){
    let turno=null;
    if (typeof cadenaFEN !== "string" || cadenaFEN.trim() === "" || !cadenaFEN.includes(' ')){
        return {Valida: false};
    }
    let bloquesCadena = cadenaFEN.split(' ');
    if(bloquesCadena.length !== 6){
        return {Valida: false};
    }
    if(bloquesCadena[1].startsWith('w')){
        turno = "blancas";
    }else if(bloquesCadena[1].startsWith('b')){
        turno = "negras";
    }else{
        return {Valida: false};
    }
    let disposicionPiezas = bloquesCadena[0].split('/');
    if(disposicionPiezas.length !== 8){
        return {Valida: false};
    }
    return {Valida: true, Empiezan: turno,Disposicion: disposicionPiezas};
}
// --- BATERÍA DE PRUEBAS ---

// 1. Caso válido (posición inicial de ajedrez - mueven blancas)
console.log("1. Válida (Blancas):", analizarFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"));

// 2. Caso válido (tras 1. e4 - mueven negras)
console.log("2. Válida (Negras):", analizarFEN("rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1"));

// 3. Error validación básica (no es string, está vacío o no tiene espacios)
console.log("3a. No es string:", analizarFEN(12345));
console.log("3b. String vacío:", analizarFEN("   "));
console.log("3c. Sin espacios:", analizarFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"));

// 4. Error desglose de campos (faltan o sobran bloques)
console.log("4. Faltan campos:", analizarFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq"));

// 5. Error comprobación de turno (no empieza por 'w' ni 'b')
console.log("5. Turno inválido:", analizarFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR x KQkq - 0 1"));

// 6. Error filas del tablero (no tiene 8 filas separadas por '/')
console.log("6. Filas incompletas:", analizarFEN("rnbqkbnr/pppppppp/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"));