// controllers/AssociacaoController.js
const Produto = require('../models/Produto');
const Fornecedor = require('../models/Fornecedor');

module.exports = {
    // ASSOCIAR (Vincular Fornecedor ao Produto)
    async associar(req, res) {
        try {
            const { id_produto, id_fornecedor } = req.params;
            
            const produto = await Produto.findByPk(id_produto);
            const fornecedor = await Fornecedor.findByPk(id_fornecedor);

            if (!produto || !fornecedor) {
                return res.status(404).json({ erro: 'Produto ou Fornecedor não encontrado' });
            }

            // O Sequelize cria essa função automaticamente por causa do "belongsToMany"
            await produto.addFornecedor(fornecedor);
            return res.json({ mensagem: 'Fornecedor associado ao produto com sucesso!' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao associar' });
        }
    },

    // LER ASSOCIAÇÕES (Ver fornecedores de um produto específico)
    async listarFornecedoresDoProduto(req, res) {
        try {
            const { id_produto } = req.params;
            
            const produto = await Produto.findByPk(id_produto, {
                // Traz os dados do produto E inclui a lista de fornecedores dele
                include: { model: Fornecedor, as: 'fornecedores', through: { attributes: [] } }
            });

            if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
            return res.json(produto);
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao buscar associações' });
        }
    },

    // DESASSOCIAR (Remover vínculo)
    async desassociar(req, res) {
        try {
            const { id_produto, id_fornecedor } = req.params;
            
            const produto = await Produto.findByPk(id_produto);
            const fornecedor = await Fornecedor.findByPk(id_fornecedor);

            if (!produto || !fornecedor) return res.status(404).json({ erro: 'Produto ou Fornecedor não encontrado' });

            await produto.removeFornecedor(fornecedor);
            return res.json({ mensagem: 'Associação removida com sucesso!' });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao desassociar' });
        }
    }
};