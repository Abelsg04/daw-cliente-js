console.log('Happy developing ✨');
console.log(1+2);
//String
var cadena1 = 'Una cadena con comillas simples';
var cadena2 = "Una cadena con comillas simples";
//Numero
var alturaCm = 182;
var pesoKg = 71.6;
var diametroTransitor =2e-9;
//Booleano
var encendido = false;
//Undefined
var sinInicializar;
//Null
var nulo = null;
//BigInt
var gigante = 1234567890123456789123412;
console.log("cadena1: "+typeof(cadena1));
console.log("cadena2: "+typeof(cadena2));
console.log("alturaCm: "+typeof(alturaCm));
console.log("pesoKg: "+typeof(pesoKg));
console.log("diametroTransitor: "+typeof(diametroTransitor));
console.log("encendido: "+typeof(encendido));
console.log("sinInicializar: "+typeof(sinInicializar));
console.log("nulo: "+typeof(nulo));
console.log("gigante: "+typeof(gigante));

//Convertir a numero una cadena
var numero = 37;
var cadena = "54";
var suma = numero + Number(cadena);
console.log("suma: "+typeof(suma)+" "+ suma);

//Tipos de variables

var variableGlobal = "He sido declarada fuera de todo el bloque";
function unaFuncion(){
    let variableLocal = "He sido declarada dentro de una funcion";
    return 0;
    //Aqui no tenemos acceso a variableGlobal ni a CONSTANTE
}
const CONSTANTE = 3.14;
variableGlobal = "He sido modificada";
//Aqui no tenemos acceso a variableLocal


//Mensaje de confirmacion
let mensaje ="¿Estas seguro de querer eliminar?";
let respuesta = confirm(mensaje);
console.log(`Respuesta del cuadro de dialogo: ${respuesta}.`);