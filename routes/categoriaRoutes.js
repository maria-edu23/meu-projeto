const express = require("express");
const router = express.Router();
const categoriaController = require("../controllers/categoriaController");

router.post("/categoria/add", categoriaController.criar);
router.get("/categorias", categoriaController.listar);
router.get("/categoria/delete/:id", categoriaController.remover);

module.exports = router;

