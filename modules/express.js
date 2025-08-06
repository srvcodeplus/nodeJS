// Importa o framework Express
const express = require('express');
// Importa o modelo do Mongoose que representa os usuários no banco de dados
const UserModel = require('../src/models/user.model');

// Cria uma instância do aplicativo Express
const app = express();
// Middleware que permite receber dados em formato JSON no corpo da requisição
app.use(express.json());
// Configura o motor de visualização como EJS
app.set('view engine', 'ejs');
// Define o diretório onde estão os arquivos de views (.ejs)
app.set('views', 'src/views');
// Middleware genérico (sem lógica, apenas passando para o próximo)
app.use((req, res, next) => {
    next();
});

// Rota para renderizar a lista de usuários usando EJS na view 'index.ejs'
app.get('/views/users', async (req, res) => {
    const users = await UserModel.find({}); // Busca todos os usuários no banco
    res.render("index", { users }); // Renderiza a página e passa os dados dos usuários
});

// -------------------------
// ROTAS DA API (JSON)
// -------------------------

// Rota para listar todos os usuários (retorna JSON)
app.get('/users', async (req, res) => {
    try {
        const users = await UserModel.find({});
        res.status(200).json(users); // 200 = OK
    } catch (error) {
        res.status(500).send(error.message); // 500 = erro interno do servidor
    }
});

// Rota para buscar um único usuário pelo ID
app.get('/users/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const user = await UserModel.findById(id); // Busca usuário pelo ID
        res.status(200).json(user); // 200 = OK
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Rota para atualizar um usuário pelo ID (PATCH = atualização parcial)
app.patch('/users/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const user = await UserModel.findByIdAndUpdate(id, req.body, { new: true }); // Atualiza e retorna o usuário atualizado
        res.status(200).json(user);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Rota para cadastrar (criar) um novo usuário
app.post('/users', async (req, res) => {
    try {
        const user = await UserModel.create(req.body); // Cria novo usuário com os dados enviados
        res.status(201).json(user); // 201 = Created
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Rota para deletar um usuário pelo ID
app.delete('/users/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const user = await UserModel.findByIdAndDelete(id); // Deleta o usuário
        res.status(200).json(user); // Retorna o usuário deletado
    } catch (error) { // Corrigido: capturar o erro corretamente
        res.status(500).send(error.message);
    }
});

// Define a porta onde o servidor Express irá rodar
const port = 8080;

// Inicia o servidor na porta especificada
app.listen(port, () => console.log(`Rodando com express na porta ${port}!`));
