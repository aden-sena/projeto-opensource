
alert("Seja bem-vindo a calculadora!");

let numero1 = parseInt(prompt("Olá! Você pode digitar o primeiro número: "));
let operacao = prompt("Agora, escolha a operação que deseja realizar: +, -, *, /");
let numero2 = parseInt(prompt("Agora, o segundo número: "));

let resultado;

switch (operacao) {
    case "+":
        resultado = numero1 + numero2;
        break;
    case "-":
        resultado = numero1 - numero2;
        break;
    case "*":
        resultado = numero1 * numero2;
        break;
    case "/":
        resultado = numero1 / numero2;
        break;
    default:
        alert("Operação inválida!");
}

alert("O resultado da operação é: " + resultado);

