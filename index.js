//Imports
const express = require("express");
const app = express ();
const bodyParser = require("body-parser");
const connection = require("./database/database");
const Pergunta = require("./database/Pergunta");
const Resposta = require("./database/Resposta");


//DataBase


connection
    .authenticate()
  .then(() => console.log("✅ Conexão feita com o banco de dados!"))
  .catch(err => console.log("❌ Erro:", err));


// View Engine EJS, faço com que o meu JS renderize o Html através do método res.render
app.set('view engine', 'ejs'); 
app.use(express.static('public'));
app.set('views','./views'); 
//Body parser, em resumo ele é utilizado pra procurar dados no body do HTML.
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

//Rotas
app.get("/",(req,res) =>{
    // SELECT * FROM PERGUNTAS
    Pergunta.findAll({raw: true, order: [ //Ordenando as perguntas
        ['id','DESC']
    ]}).then(perguntas => {
        res.render("index", {
            perguntas: perguntas //Jogando a váriavel pro meu index.
        });
    });
 });

app.get("/perguntar",(req,res) => {
    res.render("perguntar")
});

app.post("/salvarpergunta", (req, res) => {
    //Recebo os dados do formulário
    var titulo = req.body.titulo;
    var descricao = req.body.descricao;
    //Salvo os dados no meu banco de dados, como um INSERT
    Pergunta.create({
        titulo: titulo,
        descricao: descricao
    }).then(() => { //Redireciono o usuário pra página principal
        res.redirect("/");
    });
});


app.get("/pergunta/:id", (req,res) =>{
   var id = req.params.id //Coleto o parametro do usuário
   Pergunta.findOne({ //FindOne coleta um dado com uma condição
    where: {id: id}
   }).then(pergunta => {
    if(pergunta != undefined){
        Resposta.findAll({
            where: {perguntaId: pergunta.id},
            order:[ 
        ['id','DESC']
    ]
        }).then(respostas =>{
            res.render("pergunta", {
            pergunta: pergunta,
            respostas: respostas
            });
        });     
    }else{
        res.redirect("/")
    }
   })
});

app.post("/responder", (req,res) =>{
    var corpo = req.body.corpo;
    var perguntaId = req.body.pergunta;
    Resposta.create({
        corpo: corpo,
        perguntaId: perguntaId
    }).then(() => { //redireciono o usuário da pergunta
        res.redirect("/pergunta/" + perguntaId);
    });
});


app.listen(8080,() =>{
    console.log("App rodando!")
});