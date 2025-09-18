let nome = "Davi"
let idade = 40
let estudante = false
const preco = 20
let total = null

if (idade < 12) {
    console.log("O ingresso kids é totalmente de graça!")
} else if (idade >= 60) {
    total = preco - (preco * 0.3)
    console.log("O preço com desconto de 30% é:" + total)
    console.log("O valor do ingresso para idosos é de: ", total)
} else if (estudante == true && idade < 60) {
    console.log("O preço do ingresso: ", preco)
    console.log("O valor do ingresso para estudante é de R$ 10,00")
} else {
    console.log("O valor do ingresso normal,é de R$ 20,00!")
}

