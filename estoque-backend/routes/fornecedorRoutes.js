// routes/fornecedorRoutes.js
const express = require('express');
const router = express.Router();
const FornecedorController = require('../controllers/FornecedorController');

router.post('/fornecedores', FornecedorController.criar);
router.get('/fornecedores', FornecedorController.listar);
router.put('/fornecedores/:id', FornecedorController.atualizar);
router.delete('/fornecedores/:id', FornecedorController.deletar);

module.exports = router;