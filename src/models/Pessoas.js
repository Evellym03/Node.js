export class Pessoa {
    id;
    nome;
    endereco;
    profissao;
    cpf;
    rg;

    // Métodos
    exibirRelatorio() {
        console.log(`\n--- RELATÓRIO DA PESSOA ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Endereço: ${this.endereco}`);
        console.log(`Profissão: ${this.profissao}`);
        console.log(`CPF: ${this.cpf}`);
        console.log(`RG: ${this.rg}`);
        console.log(`---------------------------\n`);
    }
}