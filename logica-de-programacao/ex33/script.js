//função completa
let username = getFirstName("João Marcelo")
console.log("Seja bem-vindo " + username)
username = getFirstName("Gabriel-Gurgel", "-")
console.log("Seja bem-vindo " + username)

function getFirstName(name, splitChar=" "){
    let firstName = name.split(splitChar)[0]
    return firstName
}