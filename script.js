let num1 = parseInt(prompt("Digite o primeiro número: "));
let operacao = (prompt("Qual a operação desejada: +,  -,  /,  *"));
let num2 = parseInt(prompt("Digite o segundo número: "));

let resultado;

switch (operacao) {
    case "+":
        resultado = num1 + num2;
        break;
    case "-":
        resultado = num1 - num2;
        break;
    case "*":
        resultado = num1 * num2;
        break;
    case "/":
        resultado = num1 / num2;
        break;
    default:
        alert("Operação inválida!");
}

alert("O resultado da operação é: " + resultado);

