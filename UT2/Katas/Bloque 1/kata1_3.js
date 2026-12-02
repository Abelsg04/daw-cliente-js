// HTML: <p id="casilla">Casilla e4: Vacía</p>
// HTML: <button id="btn-mover">Mover Caballo a e4</button>
// JS (ajedrez_e4.js)
const casillaElemento = document.getElementById("casilla");
const botonMover = document.getElementById("btn-mover");
function colocarPieza() {
    const caballo = "♘";
    casillaElemento.textContent = `Casilla e4 ocupada por: ${caballo}`;
}
botonMover.addEventListener("click", colocarPieza);
