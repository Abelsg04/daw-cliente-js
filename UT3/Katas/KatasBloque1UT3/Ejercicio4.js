// Ejercicio 4: Distancia de Piezas y Métrica Chebyshev (Math.abs, Math.max & Math.sqrt) [2,0 Puntos]
// En un tablero coordinado $8 \times 8$ con ejes $x$ (1 a 8) y $y$ (1 a 8), queremos calcular la distancia de movimiento
// entre dos casillas $(x_1, y_1)$ y $(x_2, y_2)$ para distintas piezas. Crea la función calcularDistanciasTablero(x1, y1, x2, y2) que:
// • Diferencias Absolutas: Obtén $|x_2 - x_1|$ y $|y_2 - y_1|$ empleando Math.abs().
// • Pasos Mínimos de Rey (Distancia Chebyshev): Calcula el máximo entre la diferencia horizontal y vertical mediante Math.max().
// • Distancia Manhattan (Pasos de Torre): Suma ambas diferencias absolutas.
// • Distancia Vectorial Euclídea: Calcula la distancia vectorial directa $\sqrt{\Delta x^2 + \Delta y^2}$ mediante Math.sqrt() y Math.pow(), redondeada a 2 decimales con .toFixed(2)

function calcularDistanciasTablero(x1, y1, x2, y2){
    let dx=Math.abs(x2 - x1);
    let dy=Math.abs(y2 - y1);
    let rey = Math.max(dx, dy);
    let distanciaM = dy+dx;
    let distanciaE = Number(Math.sqrt(Math.pow(dx,2)+Math.pow(dy,2)).toFixed(2));
    return{
        pasosRey: rey,           // Math.max(dx, dy) -> Chebyshev
        distanciaManhattan: distanciaM, // dx + dy -> Pasos de Torre
        distanciaEuclidea: distanciaE   // Number(Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2)).toFixed(2))
    }

}
// --- BATERÍA DE PRUEBAS PARA calcularDistanciasTablero ---

// 1. Triángulo clásico 3-4-5 (ej. de a1 (1,1) a d5 (4,5) -> dx=3, dy=4)
console.log("1. Triángulo 3-4-5:", calcularDistanciasTablero(1, 1, 4, 5));
// Esperado: { pasosRey: 4, distanciaManhattan: 7, distanciaEuclidea: 5 }

// 2. Movimiento en diagonal pura (ej. de c3 (3,3) a f6 (6,6) -> dx=3, dy=3)
console.log("2. Diagonal pura:", calcularDistanciasTablero(3, 3, 6, 6));
// Esperado: { pasosRey: 3, distanciaManhattan: 6, distanciaEuclidea: 4.24 }

// 3. Movimiento en dirección inversa (coordenadas decrecientes: de (8,8) a (2,5) -> dx=6, dy=3)
// Comprueba que Math.abs() funciona bien con restas negativas
console.log("3. Dirección inversa:", calcularDistanciasTablero(8, 8, 2, 5));
// Esperado: { pasosRey: 6, distanciaManhattan: 9, distanciaEuclidea: 6.71 }

// 4. Movimiento horizontal recto (ej. de (1,4) a (8,4) -> dx=7, dy=0)
console.log("4. Horizontal recto:", calcularDistanciasTablero(1, 4, 8, 4));
// Esperado: { pasosRey: 7, distanciaManhattan: 7, distanciaEuclidea: 7 }

// 5. Misma casilla / sin movimiento (ej. de (4,4) a (4,4) -> dx=0, dy=0)
console.log("5. Misma casilla:", calcularDistanciasTablero(4, 4, 4, 4));
// Esperado: { pasosRey: 0, distanciaManhattan: 0, distanciaEuclidea: 0 }
