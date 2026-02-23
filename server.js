const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors()); // Libera o acesso para o Front-end
app.use(express.json()); // Permite que o servidor entenda JSON

// Rota principal de cálculo
app.get('/calcular', (req, res) => {
    const { n1, n2, op } = req.query;
    const num1 = Number(n1);
    const num2 = Number(n2);
    let resultado;

    switch (op) {
        case '+': resultado = num1 + num2; break;
        case '-': resultado = num1 - num2; break;
        case '*': resultado = num1 * num2; break;
        case '/': resultado = num2 !== 0 ? num1 / num2 : 'Erro: Divisão por zero'; break;
        default: resultado = 'Operação inválida';
    }

    res.json({ resultado });
});

app.listen(port, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});

// Faz o Express servir os arquivos da pasta atual (HTML, CSS, JS)
app.use(express.static(__filename.replace('server.js', '')));

// Ou uma forma mais simples:
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});