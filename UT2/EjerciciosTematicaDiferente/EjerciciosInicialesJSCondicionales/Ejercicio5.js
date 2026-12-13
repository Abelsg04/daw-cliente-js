// 2.5. Validar una contraseña (do-while loop)
// Escribe un programa que solicite al usuario que ingrese la contraseña "1234". Si no la ingresa correctamente, debe volver a pedirla hasta que la acierte.
let contrasena = 0;
do{
    contrasena = Number(prompt("Introduce la contraseña"));
}while (contrasena!==1234)