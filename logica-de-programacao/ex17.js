// OR (||)
// game -> Só pode sair se não estiver chovendo OU se estiver de guarda-chuva

let tempo = "sol"
let item = "fósforo"
let podeSair = (tempo !== "chuva") || (item === "guarda-chuva")
console.log("Nosso personagem pode sair? " + podeSair)