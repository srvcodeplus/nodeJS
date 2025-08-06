// Carrega as variáveis de ambiente definidas no arquivo `.env` para o `process.env`
require('dotenv').config();
// Importa a biblioteca Mongoose, usada para interagir com o MongoDB de forma orientada a objetos
const mongoose = require("mongoose");
// Define uma função assíncrona para conectar ao banco de dados MongoDB
const connectToDatabase = async () => {
    try {
        // Tenta se conectar ao MongoDB usando a URL armazenada na variável de ambiente MONGO_URI
        await mongoose.connect(process.env.MONGO_URI);
        // Exibe mensagem no console se a conexão for bem-sucedida
        console.log("Conectado ao MongoDB");
    } catch (error) {
        // Em caso de erro na conexão, exibe a mensagem de erro no console
        console.error("Erro ao conectar ao MongoDB: ", error);
    }
}

// Exporta a função para que ela possa ser usada em outros arquivos
module.exports = connectToDatabase;
