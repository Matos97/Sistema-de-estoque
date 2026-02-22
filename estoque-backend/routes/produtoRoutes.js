// routes/produtoRoutes.js
const express = require('express');
const router = express.Router();
const ProdutoController = require('../controllers/ProdutoController');

router.post('/produtos', ProdutoController.criar);
router.get('/produtos', ProdutoController.listar);
// Rotas novas: note que elas pedem o /:id na URL para saber qual produto alterar/apagar
router.put('/produtos/:id', ProdutoController.atualizar);
router.delete('/produtos/:id', ProdutoController.deletar);

module.exports = router;