// Ejercicio 4: Limpiador y Depurador de Comentarios PGN (replaceAll, trim) [2,0 Puntos]
// Los visores de partidas necesitan limpiar las anotaciones de comentarios entre llaves {...} y signos de exclamación/interrogación (!, ?,!!).
// Crea la función limpiarComentariosPGN(textoPGN) que:
// • Eliminar Comentarios (1,0 pt): Reemplace cualquier bloque de comentario encerrado entre llaves {...} por una cadena vacía usando
//   replaceAll() o replace() con expresión regular.
// • Limpieza de Símbolos y Espacios (1,0 pt): Elimine los signos de valoración (!, ?) y elimine espacios duplicados dejando la
//   secuencia de jugadas limpia.

function limpiarComentariosPGN(textoPGN) {
    return textoPGN
        // 1. Eliminar comentarios entre llaves {...} (1,0 pt)
        .replaceAll(/\{[^}]*\}/g, "")
        // 2. Eliminar signos de valoración (! y ?) y colapsar espacios duplicados (1,0 pt)
        .replaceAll("!", "")
        .replaceAll("?", "")
        .replaceAll(/\s+/g, " ")
        .trim();
}

// --- PRUEBAS ---
const pgnSucio = "1. e4! {Gran apertura clásica} e5 2. Nf3!! Nc6? {Defensa estándar} 3. Bb5!?";
console.log(limpiarComentariosPGN(pgnSucio));