// 2.10. Verificar palíndromos (for loop + if)
// Escribe un programa que pida una palabra y verifique si es un palíndromo (se lee igual al derecho y al revés)
let palabra = prompt("Introduce una palabra");
let palabraPolin= "";
for(let i = palabra.length -1; i >= 0; i--) {
    palabraPolin += palabra[i];
}
if(palabraPolin === palabra){
    console.log("La palabra es un palindromo");
}else {
    console.log("La palabra no es un palindromo");
}