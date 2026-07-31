import readline from 'readline-sync';
import { Pessoa } from './src/models/Pessoa.js';

console.log("=== CADASTRO DE PESSOA ===\n");

// 1. Instanciando o objeto
const minhaPessoa = new Pessoa();

// 2. Coletando dados do usuário
minhaPessoa.id = readline.questionInt("Digite o ID: ");
minhaPessoa.nome = readline.question("Digite o nome: ");
minhaPessoa.endereco = readline.question("Digite o endereco: ");
minhaPessoa.profissao = readline.question("Digite a profissao: ");
minhaPessoa.cpf = readline.question("Digite o CPF: ");
minhaPessoa.rg = readline.question("Digite o RG: ");

// 3. Exibindo o relatório
console.log("\nProcessando dados...");
minhaPessoa.exibirRelatorio();