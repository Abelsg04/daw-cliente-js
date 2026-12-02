const filaAlcanzada = 8;
const peonElemento = document.getElementById("casilla-a8");
const btnPromocionar = document.getElementById("btn-promocionar");
function promocionarPeon() {
// Operador Ternario: condicion ? valorTrue : valorFalse
    const piezaResultado = (filaAlcanzada === 8) ? "♕" : "♙";
    if (peonElemento) {
        peonElemento.textContent = piezaResultado;
    }
    console.log(`¡Promoción ejecutada! Nueva pieza: ${piezaResultado}`);
}
if (btnPromocionar) {
    btnPromocionar.addEventListener("click", promocionarPeon);
}
