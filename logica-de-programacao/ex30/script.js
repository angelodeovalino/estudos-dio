//função com parâmetros

torrar("pão de forma", "R$ 24,90")
torrar("pão integral", "jorge", "R$ 19,90")
torrar("pão de hamburguer")

function torrar(pao, valor = "por conta da casa", nome = "cliente"){
    console.log("torrada feita com " + pao)
    console.log("ela é um pedido de " + nome)
    console.log("o valor total é " + valor)
}