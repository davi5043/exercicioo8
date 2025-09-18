let idade = 78;  
if (idade < 16) {
    console.log("você não pode votar ainda!");
} else if (idade >= 16 && idade < 18 || idade > 70) {
    console.log("voto fica a sua escolha!");
} else {
    console.log("obrigatório votar!");
}

console.log("sua idade:" , idade)