// Elementos e eventos da tela inicial
const continuarBotao = document.getElementById("botao-continuar");
const telaInicial = document.getElementById("tela-inicial");
const painelPrincipal = document.getElementById("painel-principal");

continuarBotao.addEventListener("click", function() {
    
    telaInicial.classList.add("oculto");

    telaInicial.addEventListener("transitionend", () => {

        telaInicial.style.display = "none";
        
    });

    painelPrincipal.classList.remove("oculto");
    
    requestAnimationFrame(() => {
        painelPrincipal.classList.add("visivel");
    });

});

//Elementos e eventos do Painel Principal

const titulo = document.getElementById("nome-tarefa");
const descricao = document.getElementById("descricao");
const prioridade = document.getElementById("prioridade");
const data = document.getElementById("data");
const notificacao = document.getElementById("notificacao");


const botaoCadastrar = document.getElementById("cadastrarbotao");

function cadastrarTarefa() {
  const tituloTarefa = titulo.value;
  const descricaoTarefa = descricao.value;
  const prioridadeTarefa = prioridade.value;
  const dataTarefa = data.value;

  if (tituloTarefa.trim() === "") {
    mostrarNotificacao("Título inválido!", "erro");
    return;
  };


    mostrarNotificacao("Tarefa cadastrada!", "sucesso");
};

botaoCadastrar.addEventListener("click", cadastrarTarefa);

function mostrarNotificacao (mensagem, tipo) {

   notificacao.classList.remove("erro", "sucesso");

   if (tipo === "erro") {
    notificacao.classList.add("erro");

   }
   else {
    notificacao.classList.add("sucesso");
   }

   notificacao.textContent = mensagem;

   notificacao.classList.add("visivel");
  
setTimeout(function() {

   notificacao.classList.remove("visivel");

}, 3000);

}






