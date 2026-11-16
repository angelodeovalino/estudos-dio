// App de Roupas Online

// Features do App:
// - selecionar produto
// - preencher dados de pagamento
// - finalizar pagamento

let produto = [
    ["Blusa Oversized", "M", "feminina"],
    ["Blusa Casual", "P", "masculina"],
    ["Calça Cargo", "G", "masculina"],
    ["Calça Pantalona", "M", "feminina"],
    ["Boné", "Único", "Unissex"]
]
let dadosDePagamento = ["Lily", "Rua dos Alfeneiros", "maedoharry@gmail.com", "123.456.789-3", "Débito"]
let pagamentoAprovado = true

console.log("Parabéns: " + dadosDePagamento[0] + ", com o CPF: " + dadosDePagamento[3] + ". O pedido: " + produto[0] + " já está a caminho do seu endereço: " + dadosDePagamento[1])