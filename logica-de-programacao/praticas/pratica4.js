// if e else

let idade = 18

if (idade < 18) {
    console.log("Você não pode entrar no show!")
} else if (idade >= 18 && idade <= 24) {
    console.log("Você pode entrar no show, mas antes mostre a identidade!")
} else {
    console.log("Você pode entrar no show!")
}

// switch case

let pessoa = "Maria"

switch (pessoa) {
    case "Jorge":
        console.log("Olá, Sr. Jorge! Seu café já está na mesa!")
        break
    case "Juliano":
        console.log("Olá, Juliano! Os papéis que você pediu estão na sua mesa!")
        break
    default:
        console.log("Olá, Qual é o seu nome? Seja bem-vindo a SwitchCase Corporation!")
}