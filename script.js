const turma = [];

function calcularMedia (a, b){
   const media = (a + b) / 2;
    return media;
}

function definirSituacao(media){
    if(media >= 7){
     return "Aprovado";
    }
    else if(media >= 5 && media < 7 ){
        return "Recuperação";
    }
    else{
        return "Reprovado";
    }

}

function cadastrarAluno(){
    const nome = document.getElementById("iptNome").value;
    const nota1 = Number(document.getElementById("iptNota1").value);
    const nota2 = Number(document.getElementById("iptNota2").value);

    if(nome.trim() === ""){
        alert("Digite o nome do aluno");
        return; 
    }
    
    if(nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10){
        alert("Digite notas entre 0 e 10");
        return;
    }

    const media = calcularMedia (nota1, nota2);
    const situacao = definirSituacao ( media);

    const aluno = {
        nome: nome,
        nota1: nota1,
        nota2: nota2,
        media: media,
        situacao: situacao
    };

    turma.push(aluno);
    renderizarTabela("todos");
    atualizarEstatisticas();
    console.log(turma);

    document.getElementById("iptNome").value = "";
    document.getElementById("iptNota1").value = "";
    document.getElementById("iptNota2").value = "";

}

function renderizarTabela(filtro){
    const tabela = document.getElementById("tblAlunos");
    tabela.innerHTML = "";

    for(let i = 0; i < turma.length; i++){
        const aluno = turma [i];
        
     
          if(filtro === "todos" || aluno.situacao === filtro){

          tabela.innerHTML += `
            <tr>
            <td>${aluno.nome}</td>
            <td>${aluno.nota1}</td>
            <td>${aluno.nota2}</td>
            <td>${aluno.media}</td>
            <td>${aluno.situacao}</td>
           </tr>`;
         
         }
    }
}

function atualizarEstatisticas(){
    const total = turma.length;
    let soma = 0;
    let melhorAluno = turma[0];

    for(let i = 0; i < turma.length; i++){
        soma = soma + turma[i].media;

        if(turma[i].media > melhorAluno.media){
            melhorAluno = turma[i];
        }
    }

    const mediaGeral = soma / total;

    document.getElementById("txtTotalAlunos").textContent =
        "Total de Alunos: " + total;

    document.getElementById("txtMediaGeral").textContent =
        "Média Geral da Turma: " + mediaGeral.toFixed(1);

    document.getElementById("txtMaiorMedia").textContent =
        "Melhor Desempenho: " + melhorAluno.nome;
}




document.getElementById("btnCadastrar").addEventListener("click", cadastrarAluno);
document.getElementById("sltFiltro").addEventListener("change", function(){
    const filtro = document.getElementById("sltFiltro").value;
    renderizarTabela(filtro);
});



