// controllers/FornecedorController.js
const Fornecedor = require('../models/Fornecedor');

module.exports = {
    // CREATE
    async criar(req, res) {
        try {
            const { nome, cnpj, endereco, contato } = req.body;
            const fornecedor = await Fornecedor.create({ nome, cnpj, endereco, contato });
            return res.status(201).json(fornecedor);
        } catch (error) {
            return res.status(400).json({ erro: 'Erro ao criar fornecedor', detalhes: error.message });
        }
    },

    // READ
    async listar(req, res) {
        try {
            const fornecedores = await Fornecedor.findAll();
            return res.json(fornecedores);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar fornecedores' });
        }
    },

    // UPDATE
    async atualizar(req, res) {
        try {
            const { id } = req.params;
            const { nome, cnpj, endereco, contato } = req.body;
            
            const fornecedor = await Fornecedor.findByPk(id);
            if (!fornecedor) return res.status(404).json({ erro: 'Fornecedor não encontrado' });

            await fornecedor.update({ nome, cnpj, endereco, contato });
            return res.json(fornecedor);
        } catch (error) {
            return res.status(400).json({ erro: 'Erro ao atualizar fornecedor', detalhes: error.message });
        }
    },

    // DELETE
    async deletar(req, res) {
        try {
            const { id } = req.params;
            const fornecedor = await Fornecedor.findByPk(id);
            
            if (!fornecedor) return res.status(404).json({ erro: 'Fornecedor não encontrado' });

            await fornecedor.destroy();
            return res.json({ mensagem: 'Fornecedor deletado com sucesso!' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao deletar fornecedor' });
        }
    }
};