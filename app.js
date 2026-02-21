const express = require('express');
const cors = require('cors');

// Inicializa o aplicativo Express
const app = express();

// Configurações básicas (Middlewares)
app.use(cors()); // Permite que o Front-end (React) converse com esta API
app.use(express.json()); // Diz para a API que vamos trabalhar com dados no formato JSON

// Rota de teste (O "Olá Mundo" solicitado no roteiro)
app.get('/', (req, res) => {
    res.status(200).json({ mensagem: 'Olá, Mundo! API do Sistema de Estoque rodando perfeitamente.' });
});

// Configuração da porta e inicialização do servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/`);
});