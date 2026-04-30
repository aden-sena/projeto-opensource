function calc(uladora){
    switch(op){
        case '+':
            alert(`${n[0]} + ${n[1]} = ${n[0] + n[1]}`);
            break;
        case '-':
            alert(`${n[0]} - ${n[1]} = ${n[0] - n[1]}`);
            break;
        case '*':
            alert(`${n[0]} x ${n[1]} = ${n[0] * n[1]}`);
            break;
        case '/':
            alert(`${n[0]} / ${n[1]} = ${n[0] / n[1]}`);
            break;
        default:
            alert("INVÁLIDO!");
            break;
    }
}
let n = []
for(let i = 0; i < 2; i++){
let a = Number.parseInt(prompt("Digite um número:"));
n.push(a);
}
let op = prompt("Escolha a operação adição(+); subtração(-); multiplicação(*); divisão(/) ")
calc();