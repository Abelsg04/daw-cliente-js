// 2.8. Contar los caracteres en una cadena (for loop)
// Pide al usuario que ingrese una palabra e imprime la cantidad de caracteres que tiene.
let cadena = prompt("Introduce una cadena");
let cont = 0;
for (let i = 1; i <= cadena.length; i++) {
    cont++;
}
console.log(cont);