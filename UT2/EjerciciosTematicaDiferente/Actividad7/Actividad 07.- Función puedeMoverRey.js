function puedeMoverRey(enJaque, piezaDestino, colorDestino, puedeEnrocar) {
    // Completar la condición lógica que combine los parámetros
    // y devuelva un booleano `true` o `false`.
    if(!enJaque){
        if(!puedeEnrocar){
            if(piezaDestino!==null){
                if(colorDestino!==null){
                    if(colorDestino==="negras"){
                        return true;
                    }
                    return false;
                }
            }
            return true;
        }
        return true;
    }
    return false;
}

// Ejemplos de pruebas:
console.log(puedeMoverRey(false, null, null, false));
// true: rey no en jaque y destino libre

console.log(puedeMoverRey(true, "♖", "blancas", false));
// false: rey está en jaque → no puede moverse

console.log(puedeMoverRey(false, "♖", "blancas", true));
// true: aunque destino ocupado por torre propia, puede enrocar

console.log(puedeMoverRey(false, "♙", "negras", false));
// true: destino ocupado por pieza enemiga, puede capturar
