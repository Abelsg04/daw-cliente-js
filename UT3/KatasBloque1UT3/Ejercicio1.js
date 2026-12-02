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
    let valido = false
    let elo =0
    let mensaje=  ""
    entradaRaw = parseInt(entradaRaw);
    if (Number.isInteger(entradaRaw) && !Number.isNaN(entradaRaw)){
        if (entradaRaw >= 1000 && entradaRaw <= 3000){
            valido = true
            elo = entradaRaw;
            mensaje = "El numero es valido";
            return {valido, elo, mensaje};
        }else{
            valido = false
            mensaje = "El numero no es valido";
            return {valido, mensaje};
        }
    }else {
        valido = false
        mensaje = "El dato debe ser un numero valido";
        return {valido, mensaje};
    }
}
let entradaRaw = 1000;
console.log(validarYParsearElo(entradaRaw));