// Importa o módulo nativo 'http' do Node.js, usado para criar servidores web
const http = require('http');

// Define a porta onde o servidor vai escutar (neste caso, 8080)
const port = 8080;
// Cria o servidor HTTP
const server = http.createServer((req, res) => {
    
    // Verifica se a URL da requisição é '/home'
    if (req.url === '/home') {
        // Define o status HTTP como 200 (OK) e o tipo de conteúdo como HTML
        res.writeHead(200, {"Content-Type": "text/html"});
        // Envia o conteúdo da resposta
        res.end("<h1>home page</h1>");
    }

    // Verifica se a URL da requisição é '/users'
    if(req.url === '/users') {
        // Define uma lista de usuários como exemplo (mock)
        const users = [
            {
                name: "Lucas",
                email: "lucas@gmail.com"
            },
            {
                name: "Lucas Teste",
                email: "lucasteste@gmail.com"
            }
        ];

        // Define o status HTTP como 200 (OK) e o tipo de conteúdo como JSON
        res.writeHead(200, {"Content-Type": "application/json"});
        // Converte o array de usuários para JSON e envia como resposta
        res.end(JSON.stringify(users));
    }
});

// Faz o servidor escutar na porta definida
server.listen(port, () => console.log(`Rodando na porta ${port}!`));
