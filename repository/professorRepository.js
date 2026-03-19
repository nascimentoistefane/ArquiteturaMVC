const e = require("express")
const db = require("../server/db")

exports.listarProfessor = () => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM colegio", (err, result) => {
            if(err) reject(err)
                else resolve(result)
        })
    })
}

exports.buscarPorId = (id) => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM colegio WHERE id = ?", [id], (err, result) => {
            if(err) reject(err)
            else resolve(result)
        })
    })
}
exports.inserirProfessor = (professor) => {
    return new Promise((resolve, reject) => {
        const { nome, formacao } = professor

        db.query(
            "INSERT INTO colegio (nome, formacao) VALUES (?, ?)",
             [nome, formacao],
             (err, result) => {
                if(err) reject(err)
                else resolve(result)
             }
        )
    })
} 

exports.atualizarProfessor = (id, dados) => {
    return new Promise((resolve, reject) => {
        const { nome, formacao } = dados

        db.query(
            "UPDATE colegio SET nome = ?, formacao = ? WHERE id = ?",
            [nome, formacao, id],
            (err, result) => {
                if(err) reject(err)
                else resolve(result)
            }
        )
    })
}

exports.deletarProfessor = (id) => {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM colegio WHERE id = ?", [id], (err, result) => {
            if(err) reject(err)
            else resolve(result)
        })
    })
}