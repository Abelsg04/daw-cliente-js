function tiempoHastaRonda(fechaRondaFuturaStr) {
    let fechaFutura = new Date(fechaRondaFuturaStr);
    let ahora = new Date();
    let diferenciaMs = fechaFutura.getTime() - ahora.getTime();

    if (diferenciaMs <= 0) {
        return "La ronda ya ha comenzado";
    }

    const msPorDia = 1000 * 60 * 60 * 24;
    const msPorHora = 1000 * 60 * 60;
    const msPorMinuto = 1000 * 60;

    let dias = Math.floor(diferenciaMs / msPorDia);
    let horas = Math.floor((diferenciaMs % msPorDia) / msPorHora);
    let minutos = Math.floor((diferenciaMs % msPorHora) / msPorMinuto);

    return `Faltan ${dias} días, ${horas} horas y ${minutos} minutos.`;
}

console.log(tiempoHastaRonda('2026-11-20T17:00:00'));
console.log(tiempoHastaRonda('2023-01-01T10:00:00'));