const mysql = require("mysql2");
require("dotenv").config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

connection.connect((err) => {
    if(err){
        console.log("Erro ao conectar no banco:", err);
    }else{
        console.log("Conectado ao MYSQL!");
    }
})

module.exports = connection