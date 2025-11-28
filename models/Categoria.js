const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Categoria = sequelize.define("Categoria", {
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    descricao: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'Categorias',  // Força o nome da tabela como 'Categorias'
    freezeTableName: true      // Impede pluralização automática
});

module.exports = Categoria;

