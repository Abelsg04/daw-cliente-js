function sincronizarEstadoTablero(cadenaFEN, temaVisual) {
    if (navigator.onLine === false) {
        alert('Sin conexión a Internet');
        return 'Error de red';
    }

    let estadoTablero = {
        fen: cadenaFEN.trim(),
        timestamp: Date.now(),
        fechaLegible: new Date().toLocaleString('es-ES')
    };

    try {
        let textoGuardar = JSON.stringify(estadoTablero);
        localStorage.setItem('fide_partida_guardada', textoGuardar);
    } catch (error) {
        alert('Error al guardar la partida');
    }

    let temaCodificado = encodeURIComponent(temaVisual);
    document.cookie = `fide_theme=${temaCodificado}; max-age=604800; path=/`;

    let datosRecuperados = localStorage.getItem('fide_partida_guardada');
    let objetoFinal = JSON.parse(datosRecuperados);

    return objetoFinal;
}