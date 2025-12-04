import { Queue } from "../../Queue";
import leia = require("readline-sync");

const fila : Queue<string> = new Queue<string>()
let numero : number
let nome : string

do{
    console.log("******************************************** ");
    console.log("      1 - Adicionar cliente na fila          ");
    console.log("      2 - Listar todos os clientes           ");
    console.log("      3 - Retirar cliente da fila            ");
    console.log("      0 - Sair                                ");
    console.log("*********************************************");
    
    numero = leia.questionInt("Entre com a opcao desejada: ");

    switch(numero){
        case 1 : 
            nome = leia.question("adicione o cliente a fila: ");
            fila.enqueue(nome);
            console.log("cliente adicionado!");
            break

        case 2 : 
            if(fila.isEmpty()){
                console.log("Não há clientes na fila!");
            }else{
                console.log("Lista de clientes na fila: ");
                fila.printQueue()
            } 
            break

        case 3 :
            if(fila.isEmpty()){
                fila.dequeue()
                break
            }else{
                fila.dequeue()
                console.log("Nome retirado!");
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





