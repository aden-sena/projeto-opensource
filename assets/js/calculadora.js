const visor = document.getElementById("visor")

x = parseInt(prompt("Digite o primeiro número:"))
y = parseInt(prompt("Digite o segundo número: "))
op = prompt("Digite o operador:")

let result

if(op == "+"){
    result = x+y
}else if(op == "-") {
    result = x-y
}else if(op == "*") {
    result = x*y
}else if(op == "/" && x != 0 && y != 0) {
    result = x/y
}else {
    result = "ERRO"
}

visor.innerHTML = result