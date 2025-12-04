import leia = require("readline-sync");

const listaCores : Array<string> = new Array<string>()

let cor : string;
let confirma : boolean = true;

do {
    cor = leia.question("Digite uma cor: ");
    listaCores.push(cor);

    if (listaCores.length > 4)
        confirma = false;
}
while(confirma)

console.log("Lista de todas as cores", listaCores);
console.log("lista das cores ordenadas",listaCores.sort());