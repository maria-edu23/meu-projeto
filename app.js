const express = require("express");
const path = require("path");
const app = express();
const produtoRoutes = require("./routes/produtoRoutes");
const categoriaRoutes = require("./routes/categoriaRoutes");
const vendaRoutes = require("./routes/vendasRoutes");
const sequelize = require("./config/database");
const { Produto, Categoria, Venda } = require("./models");

// Configurações do Express
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

// Rotas
app.use("/", produtoRoutes);
app.use("/", categoriaRoutes);
app.use("/", vendaRoutes);

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Algo deu errado!');
});

// Inicialização do servidor
sequelize.sync({ alter: true }).then(() => {
    console.log("Banco de dados sincronizado!");
    console.log("Tabelas atualizadas com novas colunas!");
    app.listen(3000, () => {
        console.log("Servidor rodando na porta 3000");
        console.log("Acesse: http://localhost:3000");
    });
}).catch(err => {
    console.error("Erro ao sincronizar banco de dados:", err);
});