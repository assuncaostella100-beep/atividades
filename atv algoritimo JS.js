// 1 - Leia dois números inteiros e mostre a soma.
// let numero1 = Number(prompt("Insira o primeiro número: "));
// let numero2 = Number(prompt("Insira o segundo número: "));

// console.log(numero1+numero2);
// ----------------------------------------------------------
// 2 - Leia dois números reais e mostre a subtração do primeiro pelo segundo.
// let numero1 = Number(prompt("Insira o primeiro número: "));
// let numero2 = Number(prompt("Insira o segundo número: "));

// console.log(numero1-numero2);
// ----------------------------------------------------------
// 3 - Leia dois números e exiba produto, quociente e resto da divisão inteira.
// let numero1 = Number(prompt("Insira o primeiro número: "));
// let numero2 = Number(prompt("Insira o segundo número: "));

// console.log(numero1*numero2);
// console.log(numero1/numero2);
// console.log(numero1%numero2);
// ----------------------------------------------------------
// 4 - Leia a idade de uma pessoa e mostre quantos meses completos ela já viveu, considerando 12 meses por ano.
// let idade = Number(prompt("Insira sua idade: "));

// console.log(`Você tem ${idade*12} meses de vida`);
// ----------------------------------------------------------
// 5 - Leia largura e comprimento de um retângulo e informe a área e o perímetro.
// let largura = Number(prompt("Insira a largura: "));
// let comprimento = Number(prompt("Insira o comprimento"));

// console.log(`A área do retângulo é ${largura*comprimento} e o perímetro é ${(largura+comprimento)*2}`);
// ----------------------------------------------------------
// 6 - Leia a temperatura em Celsius e converta para Fahrenheit.
// let celsius = Number(prompt(""));

// console.log(`${celsius} em Fahrenheit são ${(celsius*1.8)+32}`);


//--------------------------------------------------------------

// 7 - Leia tres notas e calcule a media aritmetica.
// let nota1 = Number(prompt("Insira a nota 1: "));
// let nota2 = Number(prompt("Insira a nota 2: "));
// let nota3 = Number(prompt("Insira a nota 3: "));
// let media = (nota1+nota2+nota3)/3;

// console.log(`Sua média é ${media}`)
// ----------------------------------------------------------
// 8 - Leia três notas com pesos 2, 3 e 5 e calcule a média ponderada.
// let nota1 = Number(prompt("Insira a nota 1: "));
// let nota2 = Number(prompt("Insira a nota 2: "));
// let nota3 = Number(prompt("Insira a nota 3: "));
// let media = ((nota1*2)+(nota2*3)+(nota3*5))/(2+3+5);

// console.log(`Sua média é ${media}`);
// ----------------------------------------------------------
// 9 - Leia o valor de um produto e o percentual de desconto. Mostre desconto e preço final.
// let produto = Number(prompt("Insira o valor do produto: "));
// let percentual = Number(prompt("Insira a porcentagem de desconto: "));
// let desconto = produto*(percentual/100)

// console.log(`O desconto foi de ${desconto} e com o preço final de R$${produto-desconto}`);
// ----------------------------------------------------------
// 10 - Leia o salário e o percentual de reajuste. Mostre o novo salário.
// let salario = Number(prompt("Insira o valor do salário: "));
// let percentual = Number(prompt("Insira a porcentagem do reajuste: "));
// let reajuste = salario*(percentual/100)

// console.log(`O novo salário após o reajuste é R$${salario+desconto}`);
// ----------------------------------------------------------
// 11 - Leia a distância percorrida e o combustível gasto. Calcule o consumo médio em km por litro.
// let distancia = Number(prompt("Insira a distância percorrida: "));
// let combustivel = Number(prompt("Insira o combustível gasto: "));

// console.log(`O consumo médio de Km/L é de ${distancia/combustivel}`);
// ----------------------------------------------------------
// 12 - Leia a quantidade de dias e apresente o equivalente em semanas inteiras e dias restantes.
// let dias = Number(prompt("Insira o total de dias para ser convertido em semanas: "));

// console.log(`${dias} dias em semana(s) é/são ${Math.floor(dias/7)} semanas(s) sobrando ${dias%7} dias`);


//-----------------------------------------------------------------

// 13 - Leia um número inteiro e informe se ele é par ou ímpar.
// let numero = Number(prompt("Insira um número: "));

// if (numero%2==0){
//     console.log(`O número ${numero} é par`)
// }else{
//     console.log(`O número ${numero} é ímpar`)
// }
// ----------------------------------------------------------
// 14 - Leia um número e informe se ele é positivo, negativo ou zero.
// let numero = Number(prompt("Insira um número: "));

// if (numero==0){
//     console.log(`O número ${numero} é zero`)
// }else if(numero<0){
//     console.log(`O número ${numero} é negativo`)
// }else{
//     console.log(`O número ${numero} é positivo`)
// }
// ----------------------------------------------------------
// 15 - Leia duas notas. Informe Aprovado se a média for pelo menos 6; caso contrário, informe Recuperação.
// let nota1 = Number(prompt("Insira a primeira nota: "));
// let nota2 = Number(prompt("Insira a segunda nota: "));
// let media = (nota1+nota2)/2

// if (media>=6){
//     console.log(`Aprovado`)
// }else{
//     console.log(`Reprovado`)
// }
// ----------------------------------------------------------
// 16 - Leia a idade e informe se a pessoa pode votar: entre 16 e 17 anos ou a partir de 18 anos.
// let idade = Number(prompt("Insira sua idade: "))

// if (idade<16){
//     console.log(`Você não pode votar`)
// }else if (idade<18){
//         console.log(`Você pode votar caso queira`)
// }else{
//     console.log(`Você deve votar`)
// }
// ----------------------------------------------------------
// 17 - Leia dois números e mostre o maior. Se forem iguais, informem essa situação.
// let numero1 = Number(prompt("Insira o primeiro número"));
// let numero2 = Number(prompt("Insira o segundo número"));

// if (numero1==numero2){
//     console.log(`Os números são iguais`)
// }else if (numero1>numero2){
//     console.log(`O número ${numero1} é o maior`)
// }else{
//     console.log(`O número ${numero2} é o maior`)
// }
// ----------------------------------------------------------
// 18 - Leia a senha numérica. Se for 1234, mostre Acesso permitido; senão, Acesso negado.
// let tentativa = prompt("Insira sua senha");
// const senha = '1234'

// if (tentativa==senha){
//     console.log(`Acesso permitido`)
// }else{
//     console.log(`Acesso negado`)
// }


//------------------------

// 19 - Leia três números diferentes e mostre o maior.
// let numero1 = Number(prompt("Insira o primeiro número: "));
// let numero2 = Number(prompt("Insira o segundo número: "));
// let numero3 = Number(prompt("Insira o terceiro número: "));

// if (numero1==numero2 && numero2==numero3){
//     console.log(`Os números são iguais.`)
// }else if((numero1>numero2 && numero1>numero3)){
//     console.log(`O número ${numero1} é o maior.`)
// }else if((numero2>numero1 && numero2>numero3)){
//     console.log(`O número ${numero2} é o maior.`)
// }else{
//     console.log(`O número ${numero3} é o maior.`)
// }
// ----------------------------------------------------------------------------------
// 20 - Leia uma nota de 0 a 10 e classifique: insuficiente abaixo de 5, regular de 5 a 6,9, bom de 7 a 8,9 e excelente de 9 a 10.
// let nota = Number(prompt("Insira a nota: "));

// if (nota<5){
//     console.log(`Insuficiente`)
// }else if(nota<7){
//     console.log(`Regular`)
// }else if(nota<9){
//     console.log(`Bom`)
// }else{
//     console.log(`Excelente`)
// }
// ----------------------------------------------------------------------------------
// 21 - Leia o ano de nascimento e o ano atual. Informe a categoria: infantil até 10 anos, juvenil de 11 a 17 e adulto a partir de 18.
// let nascimento = Number(prompt("Insira o primeiro número: "));
// let ano = Number(prompt("Insira o segundo número: "));
// let idade = ano-nascimento

// if (idade<=10){
//     console.log(`Infantil`)
// }else if(idade<=17){
//     console.log(`Juvenil`)
// }else{
//     console.log(`Adulto`)
// }
// ----------------------------------------------------------------------------------
// 22 - Leia tres lados e verifique se formam um triângulo. Se formarem, classifique como equilátero, isósceles ou escaleno.
// let lado1 = Number(prompt("Insira o primeiro lado: "));
// let lado2 = Number(prompt("Insira o segundo lado: "));
// let lado3 = Number(prompt("Insira o terceiro lado: "));

// if (lado1<lado2+lado3 && lado2<lado1+lado3 && lado3<lado2+lado1){
//     if (lado1==lado2 && lado2==lado3){
//         console.log("Os valores formam um trângulo equilátero.")
//     }else if (lado1==lado2 || lado2==lado3){
//         console.log("Os valores formam um trângulo isóceles.")
//     }else{
//         console.log("Os valores formam um trângulo escaleno.")
//     }
// }else{
//     console.log("Os valores inseridos não formam um triângulo.")
// }
// ----------------------------------------------------------------------------------
// 23 - Leia peso e altura, calcule IMC e classifique: abaixo de 18,5, normal até 24,9, sobrepeso até 29,9 e obesidade a partir de 30.
// let peso = Number(prompt("Insira o primeiro número: "));
// let altura = Number(prompt("Insira o segundo número: "));
// let resultado = peso/(altura*altura)

// if (resultado<=18){
//     console.log("Muito baixo")
// }else if (resultado<25){
//     console.log("Normal")
// }else if (resultado<30){
//     console.log("Sobrepeso")
// }else{
//     console.log("Obesidade")
// }
// ----------------------------------------------------------------------------------
// 24 - Leia um código de 1 a 7 e informe o dia da semana correspondente. Para outro código, informe invalido.
// let codigo = Number(prompt("Insira o código: "));

// switch(codigo){
//     case 1:
//         console.log("Domingo");
//         break;
//     case 2:
//         console.log("Segunda-feira");
//         break;
//     case 3:
//         console.log("Terça-feira");
//         break;
//     case 4:
//         console.log("Quarta-feira");
//         break;
//     case 5:
//         console.log("Quinta-feira");
//         break;
//     case 6:
//         console.log("Sexta-feira");
//         break;
//     case 7:
//         console.log("Sábado");
//         break;
//     default:
//         console.log("Código inválido");
//         break;
// }
// ----------------------------------------------------------------------------------

// 25 - Mostre os números de 1 a 10 usando para.
// for (let i = 1; i<=10; i++){
//     console.log(i);
// }
// ----------------------------------------------------------------------------------
// 26 - Leia um número N e mostre a tabuada de N de 1 a 10.
// let numero = Number(prompt("Insira um número: "));

// for (let i=1; i<=10; i++){
//     console.log(numero*i);
// }
// ----------------------------------------------------------------------------------
// 27 - Leia 10 números e mostre a soma deles.
// let soma = 0;

// for (let i=1; i<=10; i++){
//     let numero = Number(prompt(`Insira o ${i}º número: `));
//     soma += numero;
// }
// console.log(`A soma dos números resulta em ${soma}`)

// ----------------------------------------------------------------------------------
// 28 - Leia 10 números e informe quantos são positivos.
// let positivos = 0;

// for (let i=1; i<=10; i++){
//     let numero = Number(prompt(`Insira o ${i}º número: `));
//     if (numero>0){
//         positivos  += 1;
//     }
// }
// console.log(`${positivos} números são positivos`)
// ----------------------------------------------------------------------------------
// 29 - Leia 5 notas e calcule a média da turma.
// let soma = 0;

// for (let i=1; i<=5; i++){
//     let nota = Number(prompt(`Insira a ${i}º nota: `));
//     soma += nota
// }

// console.log(`A média é ${soma/5}`)

// ----------------------------------------------------------------------------------
// 30 - Leia números até que seja digitado 0. Ao final, informe a soma dos valores digitados.
// let soma = 0;

// while (true){
//     let numero = Number(prompt(`Insira um número, digite 0 para sair`));
//     if (numero==0){
//         break;
//     }
//     soma += numero;
// }
// console.log(soma);
// ----------------------------------------------------------------------------------
// 31 - Leia números até que seja digitado um valor negativo. Informe quantos valores não negativos foram lidos.
// let positivos = 0;

// while (true){
//     let numero = Number(prompt(`Insira um número, digite um valor negativo para sair`));
//     if (numero<0){
//         break;
//     }
//     positivos++;
// }
// console.log(positivos);
// ----------------------------------------------------------------------------------
// 32 - Leia idade e sexo de varias pessoas. Encerre quando a idade digitada for 0. Informe a quantidade de maiores de idade.
// let maiores = 0;

// while (true){
//     let sexo = (prompt(`Insira seu sexo: `));
//     let idade = Number(prompt(`Insira sua idade: `));
//     if (idade==0){
//         break;
//     }else if(idade>=18){
//         maiores++;
//     }
// }
// console.log(`${maiores} pessoas são maiores de idade.`);
// ----------------------------------------------------------------------------------


// 33 - Leia uma nota e repita a leitura enquanto ela estiver fora do intervalo de 0 a 10.
// while (true){
//     let nota = Number(prompt(`Insira a nota: `));
//     if (nota<0 || nota>10){
//         break;
//     }
// }
// ----------------------------------------------------------------------------------
// 34 - Leia uma senha e permita no máximo três tentativas para acertar a senha 2026.
// let senha = 2026

// for (let i=1; i<4; i++){
//     let tentativa = Number(prompt("Insira sua senha"));
//     if (tentativa != senha){
//         alert(`Senha errada, ${3-i} tentativas restantes`);
//     }else if (tentativa == senha){
//         alert(`Acesso concebido`);
//         break
//     }
// }

// ----------------------------------------------------------------------------------
// 35 - Leia um número inteiro positivo e calcule seu fatorial.
// let numero = Number(prompt("Insira um número para calcular seu fatorial: "));
// let fatorial = 1

// for (;numero>0;numero--){
//     fatorial *= numero;
//     console.log(fatorial)
// }
// ----------------------------------------------------------------------------------
// 36 - Leia um número N e mostre todos os números pares de 0 até N.
// let numero = Number(prompt("Insira um número para calcular seu fatorial: "));

// for (let i=1; i<=numero; i++){
//     if (i%2==0){
//         console.log(i)
//     }
// }

// ----------------------------------------------------------------------------------
// 37 - Leia um número N e some todos os múltiplos de 3 entre 1 e N.
// let numero = Number(prompt("Insira um número: "));

// for (let i=1; i<=numero; i++){
//     if (i%3==0){
//         console.log(i)
//     }
// }

// ----------------------------------------------------------------------------------
// 38 - Leia um número inteiro e diga se ele é primo.
// let numero = Number(prompt("Insira um número: "));
// let divisores = 0

// for (let i=1; i<=numero; i++){
//     numero%i==0 ? divisores ++ : "";
// }
// divisores==1 ? "O número um não é primo" : 
// divisores>2 ? `O número ${numero} não é primo` : 
// `O número ${numero} é primo`;

// ----------------------------------------------------------------------------------

// 39 - Leia 8 números em um vetor e mostre todos na mesma ordem de leitura.
// let lista = []

// for (let i=1; i<=8; i++){
    // lista.push(prompt(`Insira o ${i}º número: `))
// }
// for (let i=1; i<=8; i++){
//     console.log(lista[i])
// }
// ----------------------------------------------------------------------------------
// 40 - Leia 10 números em um vetor e informe o maior e sua posição.
// let maior = 0
// let posicao = 0
// let lista = []

// for (let i=0; i<=9; i++){
    // lista.push(Number(prompt(`Insira o ${i+1}º número: `)));
//     lista[i]>maior ? maior=lista[i] : "";
// }
// posicao = lista.indexOf(maior)
// console.log(`O maior número no vetor é o ${maior} na ${posicao}º posição `);
// ----------------------------------------------------------------------------------
// 41 - Leia 8 notas em um vetor e informe a média e quantas são maiores ou iguais a média.
// let soma = 0
// let maiores = 0
// let notas = []

// for (let i=0; i<8; i++){
//     notas.push(Number(prompt(`Insira o ${i+1}º número: `)));
//     soma += notas[i];
// }
// let media = soma/8

// notas.forEach((nota) => nota>=media ? maiores++ : "");

// console.log(`Com a média de ${media}, ${maiores} notas são maiores ou iguais a ela`)
// console.log(notas)
// ----------------------------------------------------------------------------------
// 42 - Leia 10 números em um vetor e mostre-os na ordem inversa.
// let lista = []
// for (let i=0; i<10; i++){
//     lista.push(Number(prompt(`Insira o ${i+1}º número: `)));
// }
// for (let i=10; i>=0; i--){
//     console.log(lista[i])
// }
// ----------------------------------------------------------------------------------
// 43 - Leia dois vetores de 5 posições e gere um terceiro vetor com a soma das posições correspondentes.
// let lista1 = []
// let lista2 = []
// let soma = []

// for (let i=0; i<5; i++){
    // lista1.push(Number(prompt(`Insira o ${i+1}º número: `)));
// }
// for (let i=0; i<5; i++){
//     lista2.push(Number(prompt(`Insira o ${i+1}º número: `)));
// }
// for (let i=0; i<5; i++){
//     soma.push(lista1[i]+lista2[i]);
// }
// console.log(soma);
// ----------------------------------------------------------------------------------
// 44 - Leia uma matriz 3 por 3 e mostre a soma dos elementos da diagonal principal.
// matriz = []

// for (let i=0; i<3; i++){
//     const linha = []
//     for (let j=0; j<3; j++){
//         linha.push(Number(prompt(`Insira um número: `)));
//     }
//     matriz.push(linha);
// }
// console.log(matriz);
// console.log(`A diagonal principal é ${matriz[0][0]+matriz[1][1]+matriz[2][2]}`);
// ----------------------------------------------------------------------------------


