// Script 2
// podemos usar números no switch, mas não é o ideal, pois não é intuitivo
// exemplo: 1 = laranja, 2 = banana, 3 = maçã, etc

let fruta = "banana"

switch(fruta) {
    case 1:
        console.log("Suco de laranja")
        console.log("Mensagem extra")
        break
    case 2:
    case 3:
    case 4:
    case 5:
        console.log("Vitamina")
        break
    case 6:
        console.log("Suco de maçã")
        break
    default:
        console.log("Suco genérico")
}