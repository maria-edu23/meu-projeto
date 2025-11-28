const express = require("express");
const router = express.Router();
const vendaController = require("../controllers/vendaController");

// Rotas de vendas
router.get("/vendas", vendaController.listar);
router.post("/vendas/add", vendaController.criar);
router.put("/vendas/edit/:id", vendaController.editar);
router.delete("/vendas/delete/:id", vendaController.remover);
router.get("/vendas/:id", vendaController.obterPorId);
router.get("/vendas/relatorio", vendaController.relatorio);

module.exports = router;