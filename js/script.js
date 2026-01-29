function alteraTexto(){
    const texto = document.getElementById('texto');
    texto.textContent = "Alterei o texto uhuhuhuhu!";
}
//Exercício 01

function BemVindo(){
    const nome = document.getElementById('usuario').value;

    let entrada = "Seja bem-vindo " + nome;

    alert(entrada);
}

//Exercício 02
function calcular(){
    const valor1 = document.getElementById('vl1').value;
    const valor2 = document.getElementById('vl2').value;

    let soma = parseInt(valor1) + parseInt(valor2);
    let sub = parseInt(valor1) - parseInt(valor2);
    let mult = parseInt(valor1) * parseInt(valor2);
    let div = parseInt(valor1) / parseInt(valor2);

    let apresentar = "Soma = " + soma + ", Subtração = " + sub + ", Multiplicação = " + mult + " e Divisão = " + div;

    alert(apresentar);
}

//Exercício 03
function converter(){
    const celsius = document.getElementById('temperatura').value;
    let fahrenheit = (parseInt(celsius) * 9/5) + 32

    alert("Temperatura em fahrenheit = " + fahrenheit + "ºF")
}

//Exercício 05
function media(){
    const nota1 = document.getElementById('n1').value;
    const nota2 = document.getElementById('n2').value;
    const nota3 = document.getElementById('n3').value;

    let media = (parseInt(nota1) + parseInt(nota2) + parseInt(nota3))/3;

    alert("A média final é: " + media);
}

//Exercício 06
function converterMoeda(){
    const valorReal = document.getElementById('din').value;
    const cotacao = document.getElementById('cot').value;

    let convercao = valorReal / cotacao;

    alert("Valor em Dólar = $" + convercao);
}

//Exercício 07
function area(){
    const valorBase = document.getElementById('base').value;
    const valorAltura = document.getElementById('altura').value;

    let area = valorBase * valorAltura;

    alert("Área do retângulo = " + area + "cm");
}

//Exercício 08
function idade(){
    const valorNasc = document.getElementById('nasc').value;
    const valorAno = document.getElementById('ano').value;

    let idade = valorAno - valorNasc;

    alert("Você tem ou fará " + idade + " anos de idade");
}