const { Produto, Categoria } = require("../models");

module.exports = {
    listar: async (req, res) => {
        try {
            const produtos = await Produto.findAll({
                include: [{
                    model: Categoria,
                    as: 'categoria'
                }]
            });
            const categorias = await Categoria.findAll({
                order: [['nome', 'ASC']]
            });
            res.render("index", { produtos, categorias });
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao listar produtos');
        }
    },

    criar: async (req, res) => {
        try {
            const { nome, preco, categoriaId } = req.body;
            let imagem = null;
        
            if(req.file) {
                imagem = req.file.filename;
            }
            
            // Se categoriaId for vazio ou inválido, definir como null
            let categoria = null;
            if (categoriaId && categoriaId !== '' && categoriaId !== 'undefined') {
                const categoriaInt = parseInt(categoriaId);
                
                // Verificar se a categoria existe antes de criar o produto
                const categoriaExiste = await Categoria.findByPk(categoriaInt);
                if (categoriaExiste) {
                    categoria = categoriaInt;
                } else {
                    console.log(`Categoria ID ${categoriaInt} não existe. Produto será criado sem categoria.`);
                }
            }
            
            await Produto.create({ 
                nome, 
                preco, 
                imagem,
                categoriaId: categoria
            });
            res.redirect("/");
        } catch (error) {
            console.error('Erro ao criar produto:', error);
            if (error.name === 'SequelizeForeignKeyConstraintError') {
                res.status(400).send(`
                    <h2>Erro ao criar produto</h2>
                    <p>A categoria selecionada não existe no banco de dados.</p>
                    <p><strong>Solução:</strong></p>
                    <ol>
                        <li>Volte para a página inicial</li>
                        <li>Clique em "Categoria" e crie algumas categorias primeiro</li>
                        <li>Depois adicione o produto selecionando uma categoria existente</li>
                    </ol>
                    <a href="/" style="display: inline-block; padding: 10px 20px; background: #000; color: #fff; text-decoration: none; margin-top: 20px;">Voltar</a>
                `);
            } else {
                res.status(500).send('Erro ao criar produto: ' + error.message);
            }
        }
    },

    editar: async (req, res) => {
        const { nome, preco, categoriaId } = req.body;
        const { id } = req.params;
        try {
            const produtoAtual = await Produto.findByPk(id);
            if (!produtoAtual) {
                return res.status(404).send('Produto não encontrado');
            }

            let imagem = produtoAtual.imagem;
            if (req.file) {
                imagem = req.file.filename;
            }

            let categoria = null;
            if (categoriaId && categoriaId !== '' && categoriaId !== 'undefined') {
                const categoriaInt = parseInt(categoriaId);
                const categoriaExiste = await Categoria.findByPk(categoriaInt);
                if (categoriaExiste) {
                    categoria = categoriaInt;
                }
            }

            await Produto.update(
                { nome, preco, imagem, categoriaId: categoria },
                { where: { id } }
            );
            res.redirect("/");
        } catch (error) {
            console.error('Erro ao editar produto:', error);
            res.status(500).send('Erro ao editar produto: ' + error.message);
        }
    },

    remover: async (req, res) => {
        try {
            const { id } = req.params; 
            await Produto.destroy({ where: { id } }); 
            res.redirect("/"); 
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao remover produto');
        }
    }
};