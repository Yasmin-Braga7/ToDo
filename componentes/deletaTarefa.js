// Criando um componente
const BotaoDeleta = () => {
    const criarBotao = document.createElement("button");
    criarBotao.classList.add("delete-button");
    criarBotao.innerText = 'Deletar';

    criarBotao.addEventListener('click', deletarTarefa);

    return criarBotao;
}

// Função comum
const deletarTarefa = (evento) => {
    const botaoClicado = evento.target;
    const tarefa = botaoClicado.parentElement; 
    tarefa.remove();
}

export default BotaoDeleta;

