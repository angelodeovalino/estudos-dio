// guardar o valor em uma variável de resultado TRUE?FALSE

let cpfPermitido = "222.555.333-01"
let cpfDoUsuario = "222.555.333-02"

let bloqueado = cpfDoUsuario !== cpfPermitido

console.log("É um usuário inválido? " + bloqueado)

// = é atribuição
// == é para comparar o valor
// === é para comparar o valor e o formato do conteúdo
// !== é diferente?