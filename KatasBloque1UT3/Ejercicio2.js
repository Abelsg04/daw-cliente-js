// Ejercicio 2: Calculadora de Expectativa de Victoria FIDE (Math.pow & toFixed) [2,0
// Puntos]
// La FIDE calcula la expectativa de puntos $E_A$ que un jugador A obtendrá frente a un jugador B según sus ELOs
// ($R_A$ y $R_B$) mediante la fórmula:
//     E_A = 1 / (1 + 10^((R_B - R_A) / 400))
// Crea la función calcularExpectativaVictoria(eloA, eloB) que realice las siguientes operaciones:

// • Potenciación: Calcula $10^{(R_B - R_A) / 400}$ utilizando Math.pow().

// • Precisión Numérica: Formatea la probabilidad $E_A$ a 4 decimales con .toFixed(4) y conviértela de nuevo a
// número con Number().

// • Porcentaje Formateado: Genera una propiedad con el porcentaje redondeado a 1 decimal seguido del símbolo
// '%'.

// • Retorno: Devuelve un objeto { expectativa: number, porcentajeStr: string } (ej. { expectativa: 0.6401,
//     porcentajeStr: '64.0%' }).


function calcularExpectativaVictoria(eloA, eloB) {
    let expectativa = 1/(1+Math.pow(10,(eloB-eloA)/400))
    expectativa = Number(expectativa.toFixed(4))
    let porcentaje = 100 * expectativa
    let porcentajeStr = porcentaje.toFixed(1)+"%"
    return {expectativa,porcentajeStr}
}
let $R_A$ = 1000
let $R_B$ = 2999
console.log(calcularExpectativaVictoria($R_A$, $R_B$))