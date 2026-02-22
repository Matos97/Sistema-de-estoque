// config/database.js
const { Sequelize } = require('sequelize');

// Configura o Sequelize para usar o SQLite e criar o arquivo na raiz do projeto
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './estoque.sqlite' // O arquivo do banco vai se chamar assim
});

module.exports = sequelize;