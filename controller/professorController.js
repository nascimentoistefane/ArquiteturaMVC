const express = require("express")
const router = express.Router()
const repository = require("../repository/professorRepository")

router.get("/professor", async (req, res) =>{
    const dados = await repository.listarProfessor()
    res.json(dados)
})

router.get("/professor/:id", async (req, res) => {
    const dados = await repository.buscarPorId(req.params.id)
    res.json(dados)
})

router.post("/professor", async (req, res) => {
    const resultado = await repository.inserirProfessor(req.body)
    res.json(resultado)
})

router.put("/professor/:id", async (req, res) => {
    const resultado = await repository.atualizarProfessor(req.params.id, req.body)
    res.json(resultado)
})

router.delete("/professor/:id", async (req, res) => {
    const resultado = await repository.deletarProfessor(req.params.id)
    res.json(resultado)
})

module.exports = router