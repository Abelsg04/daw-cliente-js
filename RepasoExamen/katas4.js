/*Kata 4.1 [Nivel Básico / Refuerzo]: Contador de Movimientos y Regla de
las 50 Jugadas (Bucle while / do-while)
Objetivo: Simular mediante un bucle while o do...while el avance de turnos de una partida, controlando el
límite de 50 jugadas sin capturas antes de declarar tablas.
Instrucciones: Crea un archivo kata4_1.js:
1. Declara una variable jugadasSinCaptura = 0; y la constante MAX_JUGADAS = 50;.
2. Mediante un bucle while, incrementa jugadasSinCaptura de 1 en 1 simulando el paso de los turnos.
3. Imprime por consola cada turno formateado con Template Literals (ej. `Turno ${jugadasSinCaptura}: sin
peones ni capturas`).
4. Al alcanzar el límite de 50, detén la ejecución e imprime un mensaje de tablas de partida.*/

let jugadasSinCaptura =0;
let MAX_JUGADAS=50;
do {
    jugadasSinCaptura++;
    const jugada =`Turno ${jugadasSinCaptura}: sin peones ni capturas)`
    console.log(jugada);
}while(jugadasSinCaptura <MAX_JUGADAS);
console.log("Tablas de partida");


/*Kata 4.2 [Nivel Intermedio]: Recorrido de la Matriz 8x8 del Tablero
(Bucles Anidados for)
    Objetivo: Utilizar dos bucles for anidados para iterar sobre las 8 filas y 8 columnas del tablero de ajedrez,
    calculando coordenadas algebraicas y alternancia de colores.
    Instrucciones: En un archivo kata4_2.js:
1. Define un array con las columnas: const COLUMNAS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];.
2. Usa un bucle exterior para recorrer las filas (de 8 a 1) y un bucle interior para las columnas (de 0 a 7).
3. Calcula si la casilla es clara u oscura con la expresión (fila + columnaIndex) % 2 === 0.
4. Muestra en la consola la coordenada completa (ej. e4) y su color correspondiente.*/

const COLUMNAS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
for (let i = 8; i >= 1; i--) {
    for (let j = 0; j < 7; j++) {
        const columnaLetra = COLUMNAS[j];
        const cordenadas = `${columnaLetra}${i}`;
        const esCasillaClara = ((i + j) % 2 === 0);
        const colorCasilla = esCasillaClara ? 'Clara' : 'Oscura';
        const reporteCasilla = `Casilla: ${cordenadas} -> Color: ${colorCasilla}`;
        console.log(reporteCasilla);
    }
}


