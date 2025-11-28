const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Produto = sequelize.define("Produto", {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    preco: {
        type: DataTypes.FLOAT,
        allowNull: false,
        validate:{
            min:0
        }
    },
    imagem: {
        type: DataTypes.STRING,
        allowNull: true
    },
    categoriaId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'Categorias',
            key:'id'
        }
    }
}, {
    tableName: 'Produtos',
    freezeTableName: true
});

module.exports = Produto;
