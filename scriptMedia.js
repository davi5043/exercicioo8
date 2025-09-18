
let alunos = [
    {
        nome: "Davi",
        nota1: 10,
        nota2: 6
    },
    {
        nome: "Alex",
        nota1: 9,
        nota2: 7
    },
    {
        nome: "Wesley",
        nota1: 7,
        nota2: 10
    }
]


for (let aluno of alunos) {
    let media = ((aluno.nota1 + aluno.nota2) / 2).toFixed(2)

    if (media >= 7) {
        console.log(` Aluno: ${aluno.nome} / Nota 1: ${aluno.nota1} / Nota 2: ${aluno.nota2} / Média: ${media} /Aprovado!`)
    } else {
        console.log(` Aluno: ${aluno.nome}  /Nota 1: ${aluno.nota1} / Nota 2: ${aluno.nota2} / Média: ${media} /Reprovado!`)
    }
}