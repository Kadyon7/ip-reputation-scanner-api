const { Pool } = require ('pg');
//aqui estamos criando a "ponte" entre a aplicação e o BD
require ('dotenv').config();
//importando as infos do .env

//abaixo é o esqueleto da "ponte" nele passamos os parametros para conexão com o BD
const pool = new Pool ({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

//exportando para os outros arquivos utilizarem
module.exports = pool;