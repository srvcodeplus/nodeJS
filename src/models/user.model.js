// Importa o módulo mongoose, que é uma biblioteca ODM (Object Data Modeling) para MongoDB
const mongoose = require('mongoose');
// Cria um schema (estrutura) para o documento "User" no MongoDB
const userSchema = new mongoose.Schema({
    // Campo 'firstName' do tipo String, obrigatório
    firstName: {
        type: String,
        required: true,
    },
    // Campo 'lastName' do tipo String, obrigatório
    lastName: {
        type: String,
        required: true,
    },
    // Campo 'email' do tipo String, obrigatório
    email: {
        type: String,
        required: true,
    },
    // Campo 'password' do tipo String, obrigatório e com no mínimo 7 caracteres
    password: {
        type: String,
        required: true,
        minlength: 7,
    },
});

// Cria um modelo chamado "User" com base no schema definido acima.
// Esse modelo será usado para interagir com a coleção 'users' no MongoDB
const UserModel = mongoose.model("User", userSchema);
// Exporta o modelo para que ele possa ser usado em outras partes da aplicação
module.exports = UserModel;
