const { Categoria } = require("../models");

module.exports = {
    listar: async (req, res) => {
        try {
            const categorias = await Categoria.findAll({
                order: [['nome', 'ASC']]
            });
            res.json(categorias);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erro ao listar categorias' });
        }
    },

    criar: async (req, res) => {
        const { nome, descricao } = req.body;
        try {
            await Categoria.create({ nome, descricao });
            res.redirect("/");
        } catch (error) {
            console.error(error);
            if (error.name === 'SequelizeUniqueConstraintError') {
                res.status(400).send(`
                    <h2>Erro ao criar categoria</h2>
                    <p>Já existe uma categoria com o nome "<strong>${nome}</strong>".</p>
                    <p>Escolha outro nome para a categoria.</p>
                    <a href="/" style="display: inline-block; padding: 10px 20px; background: #000; color: #fff; text-decoration: none; margin-top: 20px;">Voltar</a>
                `);
            } else {
                res.status(500).send('Erro ao criar categoria: ' + error.message);
            }
        }
    },

    remover: async (req, res) => {
        try {
            const { id } = req.params;
            await Categoria.destroy({ where: { id } });
            res.redirect("/");
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao remover categoria');
        }
    }
};

