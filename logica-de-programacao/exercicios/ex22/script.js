let fruta = "abacate"

switch(fruta) {
    case "laranja":
        console.log("Suco de laranja")
        break
    case "banana":
    case "banana-nanica":
    case "banana-prata":
    case "abacate":
        console.log("Vitamina de " + fruta)
        break
    case "maçã":
        console.log("Suco de maçã")
        break
    default:
        console.log("Suco genérico")
}