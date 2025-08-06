const { Person } = require("./person");
const doteenv = require('dotenv');
const connectToDatabase = require('./src/database/connect');

// Inicializa o dotenv, para que as variáveis do .env fiquem disponíveis no `process.env`
doteenv.config();
// Chama a função que conecta ao banco de dados
connectToDatabase();
// Importa e executa o módulo que utiliza o framework Express (provavelmente inicia um servidor web)
require("./modules/express");


