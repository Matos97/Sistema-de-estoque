// app.js
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

// Importação dos Modelos
const Produto = require('./models/Produto');
const Fornecedor = require('./models/Fornecedor');

// Configurando a relação Muitos-para-Muitos (N:M)
// Isso cria a tabela intermediária 'ProdutoFornecedor' automaticamente no SQLite
// Configurando a relação Muitos-para-Muitos (N:M) com os nomes corretos em português
Produto.belongsToMany(Fornecedor, { 
    through: 'ProdutoFornecedor', 
    as: { singular: 'fornecedor', plural: 'fornecedores' } 
});

Fornecedor.belongsToMany(Produto, { 
    through: 'ProdutoFornecedor', 
    as: { singular: 'produto', plural: 'produtos' } 
});

// Importação das Rotas
const produtoRoutes = require('./routes/produtoRoutes');
const fornecedorRoutes = require('./routes/fornecedorRoutes');
const associacaoRoutes = require('./routes/associacaoRoutes');
const app = express();

app.use(cors());
app.use(express.json());

// Usando as rotas
app.use('/api', produtoRoutes);
app.use('/api', fornecedorRoutes);
app.use('/api', associacaoRoutes);
const PORT = 3000;

sequelize.sync().then(() => {
    console.log('Banco de dados conectado e sincronizado!');
    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}/`);
    });
}).catch(erro => {
    console.log('Erro ao conectar no banco de dados:', erro);
});