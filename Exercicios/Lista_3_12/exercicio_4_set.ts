// Escreva um programa para criar uma Collection Set do tipo number, inicializada com 10 valores
//  inteiros. O programa deverá solicitar ao usuário, que ele digite via teclado 1 número inteiro
//  e caso ele seja encontrado na Collection Set, exiba na tela a mensagem: O Número NN foi encontrado!
//  Caso o número não seja encontrado, o programa deverá exibir na tela a mensagem: O número NN não foi
//  encontrado!

import leia = require("readline-sync");

const listaNumeros : Set<number> = new Set<number>([2, 5, 1, 3, 4, 9, 7, 8, 10, 6]);
let numero : number = 0 

numero = leia.questionInt("digite o numero que voce deseja encontrar: ");

for(let i : number = 0; i <listaNumeros.size; i++){
    if(listaNumeros.has(numero)){
        console.log("O número %d", numero, "foi encontrado!");
        break;
    }else
        console.log("o numero %d", numero, "não foi encontrado!");
        break;
        
}









