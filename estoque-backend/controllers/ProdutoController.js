// controllers/ProdutoController.js
const Produto = require('../models/Produto');

module.exports = {
    // CREATE (Criar)
    async criar(req, res) {
        try {
            const { nome, descricao, preco, codigo_barras } = req.body;
            const produto = await Produto.create({ nome, descricao, preco, codigo_barras });
            return res.status(201).json(produto);
        } catch (error) {
            return res.status(400).json({ erro: 'Erro ao criar produto', detalhes: error.message });
        }
    },

    // READ (Ler todos)
    async listar(req, res) {
        try {
            const produtos = await Produto.findAll();
            return res.json(produtos);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar produtos' });
        }
    },

    // UPDATE (Atualizar)
    async atualizar(req, res) {
        try {
            const { id } = req.params; // Pega o ID da URL
            const { nome, descricao, preco, codigo_barras } = req.body;
            
            const produto = await Produto.findByPk(id); // Busca o produto pelo ID
            
            if (!produto) {
                return res.status(404).json({ erro: 'Produto não encontrado' });
            }

            // Atualiza os dados
            await produto.update({ nome, descricao, preco, codigo_barras });
            return res.json(produto);
        } catch (error) {
            return res.status(400).json({ erro: 'Erro ao atualizar produto', detalhes: error.message });
        }
    },

    // DELETE (Deletar)
    async deletar(req, res) {
        try {
            const { id } = req.params;
            const produto = await Produto.findByPk(id);

            if (!produto) {
                return res.status(404).json({ erro: 'Produto não encontrado' });
            }

            await produto.destroy(); // Apaga do banco
            return res.json({ mensagem: 'Produto deletado com sucesso!' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar produto' });
        }
    }
};