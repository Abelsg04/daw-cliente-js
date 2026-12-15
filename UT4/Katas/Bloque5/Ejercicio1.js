// Kata 5.1: Colección de Aperturas Únicas
// Enunciado: Crea un Set con aperturas de ajedrez y añade elementos duplicados comprobando su unicidad.

const aperturas = new Set(["Defensa Siciliana", "Apertura Española", "Gambito de Dama"]);

aperturas.add("Defensa Francesa");
aperturas.add("Defensa Siciliana");


// === BATERÍA DE COMPROBACIONES (Generada por IA) ===

console.log("Conjunto de aperturas:", aperturas);
// Resultado esperado: Set(4) { 'Defensa Siciliana', 'Apertura Española', 'Gambito de Dama', 'Defensa Francesa' }

console.log("Total de aperturas únicas (.size):", aperturas.size);