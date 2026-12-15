// Kata 2.4: Buscar Primera Victoria
// Enunciado: Encuentra la primera partida ganada ('1-0') usando find().

const registroPartidas=["0-1","0-1","1-0","1-0"];
const primeraVictoria = registroPartidas.find(partida => partida === '1-0');

console.log(primeraVictoria);