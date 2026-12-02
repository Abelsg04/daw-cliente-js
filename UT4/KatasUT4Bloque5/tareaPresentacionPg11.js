const participantes = new Set(["Abel","Shuai","Diego","Norah","Sofia","Candela"]);
const masParticipantes =new Set(["Ruben","Abel"]);
participantes.add("Marcos");
participantes.add("Samuel");
participantes.delete("Sofia");
participantes.delete("Candela");
console.log(participantes.has("Sofia"));
console.log(participantes.has("Abel"));
const participantesTotales = participantes.union(masParticipantes)
console.log(participantesTotales.has("Ruben"));
console.log(participantesTotales.has("Abel"));

const interseccion = new Set([...participantes].filter(x => masParticipantes.has(x)));
console.log(interseccion);

const diferencia = new Set([...participantes].filter(x => !masParticipantes.has(x)));
console.log(diferencia);
