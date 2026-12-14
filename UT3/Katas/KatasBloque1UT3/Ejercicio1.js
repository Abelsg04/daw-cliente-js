// Ejercicio 1: Validador y Parser de ELO FIDE (Objeto Number) [2,0 Puntos]
// Al registrar a un jugador en un torneo web, la puntuación ELO FIDE se recibe como una cadena introducida en un
// formulario (ej. " 2350 ", "2100.00" o entradas erróneas como "GranMaestro").
// Crea la función validarYParsearElo(entradaRaw) que cumpla los siguientes requerimientos:
// • Extracción Numérica: Usa Number.parseInt(entradaRaw, 10) para convertir la entrada.
// • Validación de Tipo: Verifica con Number.isNaN() y Number.isInteger() que el resultado sea un entero válido.
// • Validación de Rango FIDE: Comprueba que el valor obtenido esté comprendido entre 1000 y 3000 puntos ELO
// inclusivos.
// • Retorno Estructurado: Devuelve un objeto { valido: true/false, elo: number|null, mensaje: string }

function validarYParsearElo(entradaRaw){

    let entradaConvertida= Number.parseInt(entradaRaw,10);
    if (!Number.isNaN(entradaConvertida)&& Number.isInteger(entradaConvertida)){
      if(entradaConvertida<1000 || entradaConvertida>3000){
          return {valido: false ,elo: null ,mensaje: "El numero no esta entre los numeros comprendidos"}
      }
      return {valido: true, elo: entradaConvertida, mensaje: "El numero es correcto"};
    }else{
        return {valido: false ,elo: null ,mensaje: "El numero es incorrecto"}
    }
}
// --- BATERÍA DE PRUEBAS PARA validarYParsearElo ---

console.log("1. Válido con espacios:", validarYParsearElo(" 2350 "));
// Esperado: { valido: true, elo: 2350, mensaje: "..." }

console.log("2. Válido con decimales (parseInt trunca):", validarYParsearElo("2100.00"));
// Esperado: { valido: true, elo: 2100, mensaje: "..." }

console.log("3. Límite inferior exacto (1000):", validarYParsearElo("1000"));
// Esperado: { valido: true, elo: 1000, mensaje: "..." }

console.log("4. Límite superior exacto (3000):", validarYParsearElo("3000"));
// Esperado: { valido: true, elo: 3000, mensaje: "..." }

console.log("5. Texto no numérico:", validarYParsearElo("GranMaestro"));
// Esperado: { valido: false, elo: null, mensaje: "..." }

console.log("6. Cadena vacía:", validarYParsearElo(""));
// Esperado: { valido: false, elo: null, mensaje: "..." }

console.log("7. Fuera de rango por abajo (999):", validarYParsearElo("999"));
// Esperado: { valido: false, elo: null, mensaje: "..." }

console.log("8. Fuera de rango por arriba (3001):", validarYParsearElo("3001"));
// Esperado: { valido: false, elo: null, mensaje: "..." }

console.log("9. Número negativo:", validarYParsearElo("-1500"));
// Esperado: { valido: false, elo: null, mensaje: "..." }

console.log("10. Entrada null / undefined:", validarYParsearElo(null));
// Esperado: { valido: false, elo: null, mensaje: "..." }
