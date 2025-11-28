const Produto = require("./Produto");
const Categoria = require("./Categoria");
const Venda = require("./Venda");

Categoria.hasMany(Produto, {
    foreignKey: 'categoriaId',   // Campo que faz a ligação
    as: 'produtos'               // Nome do relacionamento (apelido)
});

Produto.belongsTo(Categoria, {
    foreignKey: 'categoriaId',
    as: 'categoria'              // Nome do relacionamento (apelido)
});

Venda.belongsTo(Produto, {
    foreignKey: 'produtoId',
    as: 'produto'
});

Produto.hasMany(Venda, {
    foreignKey: 'produtoId',
    as: 'vendas'
});

module.exports = {
    Produto,
    Categoria,
    Venda
};



