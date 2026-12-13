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
let numeroRandom= Math.floor(Math.random() * 10) + 1;
let numeroadivino = 11;
while(numeroRandom!==numeroadivino){
    numeroadivino=Number(prompt("Introduce un numero a adivinar entre 1-10"));
}
console.log(`El numero a adivinar era: ${numeroadivino}`);


// 7. Inversión de cadena
// Crea un programa que invierta una cadena de texto proporcionada por el usuario.
let cadenaInversa = prompt("Introduce una cadena");
let arrayCadenaInversa = "";
for (let i = cadenaInversa.length-1; i >= 0; i--) {
    arrayCadenaInversa =arrayCadenaInversa.concat(cadenaInversa[i]) ;
}
console.log(arrayCadenaInversa);

// 8. Número mayor
// Escribe un programa que pida tres números al usuario y muestre cuál es el mayor.
let numero1=Number(prompt("Introduce el primer numero"));
let numero2=Number(prompt("Introduce el segundo numero"));
let numero3=Number(prompt("Introduce el tercer numero"));
console.log(`El numero mayor es: ${Math.max(numero1,numero2,numero3)}`);

// 9. Generador de tabla de multiplicar
// Crea un programa que pida un número y muestre su tabla de multiplicar hasta el 10.
let numeroMultiplicar= Number(prompt("Introduce un numero"));
for (let i = 0; i <= 10; i++) {
    console.log(`${numeroMultiplicar} * ${i} = ${numeroMultiplicar*i}`);
}

// 10. Calculadora simple
// Escribe un programa que actúe como una calculadora simple, permitiendo al usuario sumar, restar, multiplicar o dividir dos números.
let opc=0;
while (opc!==5){
    opc=Number(prompt("1-Suma \n 2-Resta \n 3-Multiplicar \n 4-Dividir \n 5-Salir"));
    switch(opc){
        case 1:
            let suma= (Number(prompt("Numero a sumar 1"))+Number(prompt("Numero a sumar 2")));
            console.log(suma);
            break;
        case 2:
            let resta= (Number(prompt("Numero a restar 1"))+Number(prompt("Numero a restar 2")));
            console.log(resta);
            break;
        case 3:
            let multiplicacion= (Number(prompt("Numero a multiplicar 1"))+Number(prompt("Numero a multiplicar 2")));
            console.log(multiplicacion);
            break;
        case 4:
            let division1= Number(prompt("Numero a dividir 1"));
            let division2 = Number(prompt("Numero a dividir 2"));
            if (division1===0 &&division2===0){
                console.log("Division no permitida")
            }
            let division=division1/division2;
            console.log(division);
            break;
    }
}

