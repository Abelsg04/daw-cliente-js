// Ejercicio 4: Limpiador y Depurador de Comentarios PGN (replaceAll, trim) [2,0 Puntos]
// Los visores de partidas necesitan limpiar las anotaciones de comentarios entre llaves {...} y signos de exclamación/interrogación (!, ?,!!).
// Crea la función limpiarComentariosPGN(textoPGN) que:
// • Eliminar Comentarios (1,0 pt): Reemplace cualquier bloque de comentario encerrado entre llaves {...} por una cadena vacía usando
//   replaceAll() o replace() con expresión regular.
// • Limpieza de Símbolos y Espacios (1,0 pt): Elimine los signos de valoración (!, ?) y elimine espacios duplicados dejando la
//   secuencia de jugadas limpia.

let partidaPGN = "1. e4 {El blanco domina el centro}   e5 2. Nf3! Nc6 3. Bb5?! {Apertura Española}    a6!! ";

function limpiarComentariosPGN(textoPGN) {
    let sinComentarios = textoPGN.replace(/\{[^}]*\}/g, "");

    let sinSimbolos = sinComentarios.replaceAll("!", "").replaceAll("?", "");
    
    let textoLimpio = sinSimbolos.replace(/\s+/g, " ").trim();

    return textoLimpio;
}

console.log(limpiarComentariosPGN(partidaPGN));