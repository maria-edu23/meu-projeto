const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Venda = sequelize.define("Venda", {
    produtoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Produtos',
            key: 'id'
        }
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        validate: {
            min: 1
        }
    },
    precoUnitario: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    precoTotal: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    cliente: {
        type: DataTypes.STRING,
        allowNull: true
    },
    observacoes: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    dataVenda: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'Vendas',
    freezeTableName: true
});

module.exports = Venda;