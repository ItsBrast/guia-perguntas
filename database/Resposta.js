const Sequelize = require ("sequelize");
const connection = require("./database");

// Isso é um model, uma representação da TABELA SQL.
const Resposta = connection.define('respostas',{
    corpo:{
        type: Sequelize.TEXT, // Textos curtos
        allowNull: false //impede que o campo receba valores nulos
    },
    perguntaId:{
        type: Sequelize.INTEGER, // Números inteiros, ID
        allowNull: false
    }
    
});


Resposta.sync({force: false}).then(() =>{}); //Sincroniza o código com o banco de dados, force: false cria a tabela caso ela não exista.

module.exports = Resposta;