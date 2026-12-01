// Ejercicio 4: Distancia de Piezas y Métrica Chebyshev (Math.abs, Math.max & Math.sqrt) [2,0 Puntos]
// En un tablero coordinado $8 \times 8$ con ejes $x$ (1 a 8) y $y$ (1 a 8), queremos calcular la distancia de movimiento
// entre dos casillas $(x_1, y_1)$ y $(x_2, y_2)$ para distintas piezas. Crea la función calcularDistanciasTablero(x1, y1, x2, y2) que:
// • Diferencias Absolutas: Obtén $|x_2 - x_1|$ y $|y_2 - y_1|$ empleando Math.abs().
// • Pasos Mínimos de Rey (Distancia Chebyshev): Calcula el máximo entre la diferencia horizontal y vertical mediante Math.max().
// • Distancia Manhattan (Pasos de Torre): Suma ambas diferencias absolutas.
// • Distancia Vectorial Euclídea: Calcula la distancia vectorial directa $\sqrt{\Delta x^2 + \Delta y^2}$ mediante Math.sqrt() y Math.pow(), redondeada a 2 decimales con .toFixed(2)

function calcularDistanciasTablero(x1, y1, x2, y2){
    let difX = Math.abs(x2 - x1)
    let difY = Math.abs(y2 - y1)

    let distanciaRey = Math.max(difX, difY)
    let movimientoL = difX + difY

    let distanciaEuclidea = Math.sqrt(Math.pow(difX, 2) + Math.pow(difY, 2)).toFixed(2)
    return {
        distanciaRey,
        movimientoL,
        distanciaEuclidea
    }
}
console.log(calcularDistanciasTablero(1,1, 4, 5))