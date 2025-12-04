// Escreva um programa para criar uma Collection Set do tipo number. 
// O programa deverá solicitar ao usuário, que ele digite via teclado 10 valores 
// inteiros não repetidos e adicione-os individualmente na Collection Set. Em seguida,
//  faça o que se pede:
// Mostre na tela todos os elementos da Collection Set. 
// Veja o exemplo abaixo:

import leia = require("readline-sync");

const conjuntoNumeros : Set<number> = new Set<number>();

let numero : number;
let confirma : boolean = true;

do{
    numero = leia.questionInt("Digite um numero: ");

    if(conjuntoNumeros.has(numero)){
        console.log("Este número ja existe na lista. Digite outro número");
    }else
        conjuntoNumeros.add(numero);

    if(conjuntoNumeros.size > 9 ){
        confirma = false;
    }

}while(confirma)

console.log("Lista de números:", conjuntoNumeros);
    
