let jugadasSinCaptura = 0;
const MAX_JUGADAS = 50;
while (jugadasSinCaptura < MAX_JUGADAS) {
    jugadasSinCaptura++;
    console.log(`Jugada ${jugadasSinCaptura}: Movimiento realizado sin capturas.`);
}
if (jugadasSinCaptura === MAX_JUGADAS) {
    console.log(`¡Tablas aplicadas! Se han alcanzado ${MAX_JUGADAS} jugadas sin capturas.`);
}
