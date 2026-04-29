const Sequelize = require ("sequelize");
const connection = require("./database");

// Isso é um model, uma representação da TABELA SQL.
const Pergunta = connection.define('perguntas',{
    titulo:{
        type: Sequelize.STRING, // Textos curtos
        allowNull: false //impede que o campo receba valores nulos
    },
    descricao: {
        type: Sequelize.TEXT, // Textos longos
        allowNull: false
    }
    
});


Pergunta.sync({force: false}).then(() =>{}); //Sincroniza o código com o banco de dados, force: false cria a tabela caso ela não exista.

module.exports = Pergunta;