// 2.1. Comprobar si un número es positivo, negativo o cero (if-else)
// Escribe un programa que pida un número al usuario e indique si es positivo, negativo o cero.

let num=Number(prompt("Introduce un numero"));
if(num===0){
    console.log("El numero es 0")
}else if(num<0){
    console.log("El numero es negativo")
}else if(num>0){
    console.log("El numero es positivo")
}else{
    console.log("Numero invalido")
}