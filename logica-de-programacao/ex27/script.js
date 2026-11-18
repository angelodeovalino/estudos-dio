torrar() // chamando função


function torrar() {
    colocarPao() // função dentro de outra função
    console.log("torrando pão")
    retirarPao()
    console.log("finalizado")

}

function colocarPao() {
    console.log("preparando para colocar o pão")
    console.log("colocando pão")
}

function retirarPao() {
    console.log("retirando o pão")
}
