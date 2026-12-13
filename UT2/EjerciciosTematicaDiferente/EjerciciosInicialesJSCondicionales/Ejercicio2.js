// 2.2. Comprobar el día de la semana (switch-case)
// Crea un programa que pida un número del 1 al 7 e indique el día de la semana correspondiente.
let dia = Number(prompt("Introduce un dia de la semana(1-7)"));
switch (dia) {
    case 1:
        console.log("Lunes");
        break;
    case 2:
        console.log("Martes");
        break;
    case 3:
        console.log("Miercoles");
        break;
    case 4:
        console.log("Jueves");
        break;
    case 5:
        console.log("Viernes");
        break;
    case 6:
        console.log("Sabado");
        break;
    case 7:
        console.log("Domingo");
        break;
    default:
        console.log("El numero no esta entre 1 y 7");

}