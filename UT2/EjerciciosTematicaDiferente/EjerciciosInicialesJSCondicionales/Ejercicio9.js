// 2.9. Juego de adivinanza de número (while + if)
// Crea un juego donde el programa elija un número aleatorio entre 1 y 10 y el usuario debe
// adivinarlo. El juego debe seguir hasta que el usuario acierte.

let num=0;
let secreto=Math.floor(Math.random()*10)+1;
do{
    num=Number(prompt("Introduce un numero"));
}while(num!==secreto)
console.log("Numero adivinado!");