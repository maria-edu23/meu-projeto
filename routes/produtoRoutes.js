const express = require("express");
const multer =  require("multer");
const path = require("path");

const router = express.Router();
const produtoController = require("../controllers/produtoController");
const storage =  multer.diskStorage({
    destination:(req,file, cb) => cb(null,"uploads/"),
    filename:(req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload =  multer({ storage});


router.post("/add", upload.single("imagem"), produtoController.criar);
router.post("/edit/:id", upload.single("imagem"), produtoController.editar);
router.get("/", produtoController.listar);
router.get("/delete/:id", produtoController.remover); 

module.exports = router;