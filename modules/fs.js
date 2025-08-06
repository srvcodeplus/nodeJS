// Importa o módulo 'fs' para manipulação de arquivos
const fs = require('fs');
// Importa o módulo 'path' para trabalhar com caminhos de arquivos e diretórios de forma segura
const path = require('path');


// ==== CRIAÇÃO DE ARQUIVO, ADIÇÃO E LEITURA ====

// Cria um arquivo chamado 'teste.txt' dentro da pasta 'teste'
// O conteúdo inicial será "hello node!"
fs.writeFile(
  path.join(__dirname, "/teste", "teste.txt"), // Caminho completo do arquivo
  "hello node!", // Conteúdo inicial
  (error) => {
    if (error) {
      return console.log('Error: ', error); // Mostra erro, se houver
    }
    console.log('criado com sucesso!'); // Sucesso ao criar o arquivo

    // Adiciona texto ao final do arquivo (sem apagar o conteúdo anterior)
    fs.appendFile(
      path.join(__dirname, "/teste", "teste.txt"), // Mesmo caminho do arquivo
      "hello Word!", // Texto que será adicionado
      (error) => {
        if (error) {
          return console.log('Error: ', error); // Mostra erro, se houver
        }
        console.log("adicionado com sucesso!"); // Sucesso ao adicionar
      }
    );

    // Lê o conteúdo do arquivo criado, com codificação UTF-8
    fs.readFile(
      path.join(__dirname, '/teste', 'teste.txt'), // Caminho do arquivo
      'utf-8', // Codificação
      (error, data) => {
        if (error) {
          return console.log("Error ", error); // Mostra erro, se houver
        }
        console.log(data); // Exibe o conteúdo do arquivo no console
      }
    );
  }
);
