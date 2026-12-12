// 1. Hola, Mundo
// Escribe un programa que muestre "Hola, Mundo" en la consola.
console.log("Hola, Mundo");

// 2. Suma de dos números
// Crea un programa que pida al usuario dos números y muestre su suma.
let num1 = Number(prompt("Primer numero: "));
let num2 = Number(prompt("Segundo numero: "));
console.log(num1+num2);

// 3. Número par o impar
// Escribe un programa que pida un número y determine si es par o impar.
let num = Number(prompt("Introduce un numero: "));
console.log(num%2===0 ? "El numero es par": "El numero no es par");

// 4. Calcular el área de un triángulo
// Crea un programa que calcule el área de un triángulo a partir de su base y altura.
let base =12;
let altura = 32;
console.log(`El area de un triangulo se calcula haciendo base(${base}) * altura(${altura})/2`);
console.log((base*altura)/2);

// 5. Contador de vocales
// Pide al usuario una palabra y cuenta cuántas vocales tiene.
let palabra = prompt("Introduce una palabra");
const vocales = ["a", "e", "i", "o", "u"];
let cont=0;
for (let i = 0; i < palabra.length; i++) {
    if(vocales.includes(palabra.charAt(i))){
        cont++;
    }
}
console.log(cont);

// 6. Adivina el número
// Crea un juego que genere un número aleatorio entre 1 y 10 y permita al usuario adivinarlo.


// 7. Inversión de cadena
// Crea un programa que invierta una cadena de texto proporcionada por el usuario.


// 8. Número mayor
// Escribe un programa que pida tres números al usuario y muestre cuál es el mayor.


// 9. Generador de tabla de multiplicar
// Crea un programa que pida un número y muestre su tabla de multiplicar hasta el 10.


// 10. Calculadora simple
// Escribe un programa que actúe como una calculadora simple, permitiendo al usuario sumar,
//     restar, multiplicar o dividir dos números.
