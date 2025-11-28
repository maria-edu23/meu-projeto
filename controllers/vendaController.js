const { Venda, Produto, Categoria } = require("../models");

module.exports = {
    listar: async (req, res) => {
        try {
            const vendas = await Venda.findAll({
                include: [{
                model: Produto,
                as: 'produto',
                include: [{
                    model: Categoria,
                    as: 'categoria'
                }]
                }],
                order: [['dataVenda', 'DESC']]
            });

            //Calcular estatistica
            const totalVendas = vendas.length;
            const valorTotal = vendas.reduce((sum, venda) => sum + venda.precoTotal, 0);
            const produtosVendidos = vendas.reduce((sum, venda) => sum + venda.quantidade,0);

            res.json({
                vendas,
                estatisticas: {
                    totalVendas,
                    valorTotal,
                    produtosVendidos
                }
            });
        } catch (error) {
            console.error('Erro ao listar vendas:', error);
            res.status(500).json({ error: 'Erro ao listar vendas' });
        }
    },

    //Criar nova venda
    criar: async (req, res) => {
        try {
            const { produtoId, quantidade, cliente, observacoes } = req.body;

            //Validar se produto existe
            const produto = await Produto.findByPk(produtoId);
            if (!produto) {
                return res.status(404).json({ error: 'Produto não encontrado'});
            }

            //Calcular valores
            const quantidadeInt = parseInt(quantidade);
            const precoUnitario = produto.preco;                     
            const precoTotal = precoUnitario * quantidadeInt;
            
            //Criar venda
            const venda = await Venda.create({
                produtoId: parseInt(produtoId),
                quantidade: quantidadeInt,
                precoUnitario,
                precoTotal,
                cliente: cliente || null,
                observacoes: observacoes || null,
                dataVenda: new Date()
            });

            res.json({
                sucess: true,
                message: 'Venda registrada com sucesso!',
                venda
            });
        } catch (error) {
            console.error('Erro ao criar venda:', error);
            res.status(500).json({ error: 'Erro ao criar venda:' + error.message });
        }
    },

    //Editar venda
    editar: async (req,res) => {
        try {
            const { id } = req.params;
            const { produtoId, quantidade, cliente, observacoes } = req.body;

            const venda = await Venda.findByPk(id);
            if(!venda) {
                return res.status(404).json({ error: 'Venda não encontrado'});
            }

            //validar produto se foi alterado
            const produto = await Produto.findByPk(produtoId);
            if(!produto) {
                return res.status(404).json({ error: 'Produto não encontrado'});
            }

            //recalcular valores
            const quantidadeInt = parseInt(quantidade);
            const precoUnitario = produto.preco;
            const precoTotal = precoUnitario * quantidadeInt;

            await venda.update({
                produtoId: parseInt(produtoId),
                quantidade: quantidadeInt,
                precoUnitario,
                precoTotal,
                cliente: cliente || null,
                observacoes: observacoes || null
            });

            res.json({
                sucess: true,
                message: 'Venda atualizada com sucesso!', venda
            });
        }catch (error) {
            console.error('Erro ao editar venda:', error);
            res.status(500).json({ error: 'Erro ao editar venda:' + error.message });
        }
    },

    // Remover venda
    remover: async (req, res) => {
        try {
            const { id } = req.params;

            const venda = await Venda.findByPk(id);
            if(!venda) {
                return res.status(404).json({ error: 'Venda não encontrada'});
            }

            await venda.destroy();

            res.json({
                sucess: true,
                message: 'Venda removida com sucesso!'
            });
        } catch (error) {
            console.error('Erro ao remover venda:', error);
            res.status(500).json({ error: 'Erro ao remover venda' });
        }
    },

    //Obter venda por ID
    obterPorId: async (req, res) => {
        try {
            const { id } = req.params;

            const venda = await Venda.findByPk(id, {
                include:[{
                    model: Produto,
                    as: 'produto',
                    include: [{
                        model: Categoria,
                        as: 'categoria'
                    }]
                }]
            });

            if (!venda) {
                return res.status(404).json({ error: 'Venda não encontrada!'});
            }

            res.json(venda);
        } catch (error) {
            console.error('Erro ao obter venda:', error);
            res.status(500).json({ error: 'Erro ao remover venda' });
        }
    },

//Obter relatório de vendas
relatorio: async (req, res) => {
    try{
        const { dataInicio, dataFim } = req.query;

        let whereClause = {};
        if (dataInicio && dataFim) {
            whereClause.dataVenda = {
                [require('sequelize').Op.between]: [new Date(dataInicio), new Date(dataFim)]
            };
        }


        const vendas = await Venda.findAll({
            where: whereClause,
            include: [{
                model: Produto,
                as: 'produto',
                include: [{
                    model: Categoria,
                    as: 'categoria'
                }]
            }],
            order: [['dataVenda', 'DESC']]
        });

        //Agrupar por produto
        const vendasPorProduto = {};
        vendas.forEach(venda => {
            const produtoNome = venda.produto.nome;
            if (!vendasPorProduto[produtoNome]) {
                vendasPorProduto[produtoNome] = {
                    quantidade: 0,
                    valorTotal: 0
                };
            }
            vendasPorProduto[produtoNome].quantidade += venda.quantidade;
            vendasPorProduto[produtoNome].valorTotal += venda.precoTotal;
        });

        const totalVendas = vendas.length;
        const valorTotal = vendas.reduce((sum, venda) => sum + venda.precoTotal, 0);
        const produtosVendidos = vendas.reduce((sum, venda) => sum + venda.quantidade, 0);

        res.json({
            periodo: { dataInicio, dataFim },
            estatisticas: {
                totalVendas,
                valorTotal,
                produtosVendidos
            },
            vendasPorProduto,
            vendas
        });
    } catch (error) {
        console.error('Error ao gerar relatório:', error);
        res.status(500).json({ error : 'Error ao gerar relatório'});
    }
}
};