const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("loja", "root", "123456789", {
    host: "localhost",
    dialect: "mysql"
});

module.exports = sequelize;

