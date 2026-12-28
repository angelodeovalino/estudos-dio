//classes => padronização do formato de uma estrutura de dados
//objetos => a mesma estrutura de dados, mas com valores diferentes das propriedades e também pode ter métodos inteligentes (funções próprias)

class formaDeBolo {
    //classe: guarda dados e funções, pode ter informações e comportamentos
    constructor(saborDaMassa, saborRecheio){
        //this: "chama a classe" -> essa classe com a variável ...
        // mesma coisa de let sabor...
        this.saborDaMassa = saborDaMassa
        this.saborRecheio = saborRecheio
    }
    // não precisa da palavra function
    escrever(){
        console.log(`O bolo é de ${this.saborDaMassa} com ${this.saborRecheio}.`)
    }

    assar(){
        console.log(`bolo assando: ${this.saborDaMassa} com ${this.saborRecheio}`)
    }
}

let boloFesta = new formaDeBolo("chocolate", "nutella") // object
let boloPremium = new formaDeBolo("baunilha", "coco")

boloFesta.saborDaMassa = "leite ninho"

boloFesta.escrever()
boloFesta.assar()
boloPremium.escrever()
boloPremium.assar()
