// routes/associacaoRoutes.js
const express = require('express');
const router = express.Router();
const AssociacaoController = require('../controllers/AssociacaoController');

// Repare que a URL já pede o ID do produto e o ID do fornecedor na mesma linha!
router.post('/produtos/:id_produto/fornecedores/:id_fornecedor', AssociacaoController.associar);
router.get('/produtos/:id_produto/fornecedores', AssociacaoController.listarFornecedoresDoProduto);
router.delete('/produtos/:id_produto/fornecedores/:id_fornecedor', AssociacaoController.desassociar);

module.exports = router;