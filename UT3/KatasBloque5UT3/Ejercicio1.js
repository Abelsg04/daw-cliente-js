// Kata 1: Guardado de Preferencias de Tablero (localStorage.setItem / getItem) [2,0 Puntos]
// Crea la función gestionarPreferenciaTema(nuevoTema) que controle las preferencias de interfaz: • Validación de
// Entrada: Si se recibe un nuevoTema válido ('oscuro', 'madera', 'neon'), guárdalo en localStorage bajo la clave
// 'tema_tablero'. • Lectura e Inicialización: Si no se pasa argumento o se recibe null, lee el valor actual de
// localStorage. • Valor por Defecto: Si no existe ninguna preferencia previa en el almacenamiento, debe guardar e
// inicializar el tema por defecto 'madera'. • Retorno: Devuelve una cadena formateada: `Tema de tablero activo:
// ${temaFinal}`

function gestionarPreferenciaTema(nuevoTema){
    let temasDisp= ['oscuro', 'madera', 'neon'];
    if(nuevoTema !==null&& temasDisp.includes(nuevoTema)){
        localStorage.setItem('temaTablero', nuevoTema);
    }
    let temaFinal = localStorage.getItem('temaTablero');
    if (temaFinal === null) {
        temaFinal = 'madera';
        localStorage.setItem('temaTablero', temaFinal);
    }
    return `Tema de tablero activo: ${temaFinal}`;
}

console.log(gestionarPreferenciaTema('oscuro'));
