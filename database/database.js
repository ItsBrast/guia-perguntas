const { Sequelize } = require("sequelize");
//Informações principais do meu banco, como nome, usuário e senha.
const connection = new Sequelize("guiaperguntas", "root", "1461", {
  host: "localhost",
  dialect: "mysql", //Falo para o Sequelize que vou utilizar a Linguagem SQL
});

module.exports = connection;
