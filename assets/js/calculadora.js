const visor = document.getElementById('visor');

// Adiciona os números e operadores no visor
function adicionar(valor) {
    visor.value += valor;
}

// Limpa tudo o que está no visor
function limpar() {
    visor.value = "";
}

// Pega a string do visor e resolve a conta
function calcular() {
    try {
        // eval() transforma o texto em operação matemática
        visor.value = eval(visor.value);
    } catch (e) {
        alert("Conta inválida!");
        limpar();
    }
}
