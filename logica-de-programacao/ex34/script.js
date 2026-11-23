//JSON = JAVASCRIPT OBJECT NOTATION
// chave e valor com o objetivo de transferir dados quando o código fica muito complexo

let invoice = require('./invoice.json')

let nameID = "Ângelo"
let age = 24
let products = ["PS5", "GTA 6", "Teclado mecânico", "Monitor LG Ultragear 27'"]
let productsValues = [5459.90, 559.90, 129.90, 899.90]

generateInvoice(invoice)

function generateInvoice(invoice){
    console.log(`O comprador é ${invoice.nameID}`)
    console.log(`A idade é ${invoice.age}`)
    console.log("---------")

    for(const index in invoice.products) {
        let [productName, productPrice] = invoice.products[index]
        console.log(` - ${productName}: ${productPrice}`)
    }
    
}