//aluno 1
let nome1 = "Thiago";
let nota1 = 8;
let nota2 = 6;

let media1 = calcularMedia(nota1, nota2);
let situacao1 = verificarSituacao(media1);

mostrarResultado(nome1, media1, situacao1);

//aluno 2
let nome2 = "João";
let nota3 = 5;
let nota4 = 9;

let media2 = calcularMedia(nota3, nota4);
let situacao2 = verificarSituacao(media2);
mostrarResultado(nome2, media2, situacao2);

//aluno 3
let nome3 = "Kevin";
let nota5 = 5;
let nota6 = 6;

let media3 = calcularMedia(nota5, nota6);
let situacao3 = verificarSituacao(media3);
mostrarResultado(nome3, media3, situacao3);



function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2;
}

function verificarSituacao(media) {
    if (media >= 7) {
        return "Aprovado";
    } else if (media >= 5) {
        return "Recuperação!";
    } else if (media < 7) {
        return "Recuperação";
    } else {
        return "Reprovado";
      }
}

function mostrarResultado(nome, media, situacao) {
    console.log("Aluno: " + nome);
    console.log("Média: " + media);
    console.log("Situação: " + situacao);
}
