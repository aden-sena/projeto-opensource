// Seleciona o elemento do visor
const visor = document.getElementById('visor');

// Função para adicionar números e operadores na tela
function adicionarAoVisor(valor) {
    if (visor.innerText === '0' || visor.innerText === 'Erro') {
        visor.innerText = valor;
    } else {
        visor.innerText += valor;
    }
}

// Função para limpar a tela da calculadora
function limparVisor() {
    visor.innerText = '0';
}

// Função para processar e calcular a expressão matemática
function calcular() {
    try {
        // eval() processa a string matemática digitada na tela
        visor.innerText = eval(visor.innerText);
    } catch (error) {
        visor.innerText = 'Erro';
    }
}
