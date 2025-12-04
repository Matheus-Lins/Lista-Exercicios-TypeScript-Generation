// Escreva um programa contendo uma Collection Stack (Pilha) de Objetos string,
//  para organizar a retirada de livros de uma pilha. 
// O programa deverá ter um Menu que aceitará as opções 0, 1, 2 e 3:
// 1: Adicionar um novo livro na pilha. Deve solicitar o nome do livro.(x)
// 2: Listar todos os livros da Pilha(x)
// 3: Retirar um livro da pilha (x)
// 0: O programa deve ser finalizado. (x) Caso a pilha esteja vazia, ao tentar retirar um livro da pilha, o programa deverá informar que a pilha está vazia.
//

import { Stack } from "../../Stack";
import leia = require("readline-sync");

const pilha : Stack<string> = new Stack<string>();
let numero : number 
let livro : string

do{
    console.log("******************************************** ");
    console.log("      1 - Adicionar livros na pilha          ");
    console.log("      2 - Listar todos os livros             ");
    console.log("      3 - Retirar livro da pilha             ");
    console.log("      0 - Sair                               ");
    console.log("*********************************************");

    numero = leia.questionInt("Entre com a opcao desejada: ");

    switch(numero){
        case 1 : 
            livro = leia.question("adicione um livro a pilha: ");
            pilha.push(livro);
            console.log("Livro adicionado!");
            break

        case 2 : 
            if(pilha.isEmpty()){
                console.log("Não há livros na pilha!");
            }else{
                console.log("Lista de Livros: ");
                pilha.printStack()
            } 
            break

        case 3 :
            if(pilha.isEmpty()){
                pilha.pop()
                break
            }else {
                pilha.pop()
                console.log("Livro retirado!");
                break
            }
           

        case 0 :
            console.log("Obrigado por usar o sistema!");
            break
        
        default :
            console.log("Digite um número válido");
            break
    }
    

}while(numero !== 0)
