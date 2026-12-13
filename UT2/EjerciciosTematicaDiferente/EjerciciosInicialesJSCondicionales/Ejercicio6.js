// 2.6. Encontrar el número máximo en un array (for-of loop)
// Dado un array de números, encuentra el número máximo usando for-of.
let array = [1,23,123,131,31,31,31,31,3];
let max=0;
for (const i of array) {
    if (i > max) {
        max = i;
    }
}
console.log(max);