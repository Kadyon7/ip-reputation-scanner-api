const axios = require('axios');
//axios é oq faz a API consultar 
const pool = require('../config/database');
require('dotenv').config();

const scanIp = async (req, res) => {

    //tratamento de erros
    try {
        const {ip} = req.body;//req.body → o JSON que o usuário mandou
        //pega só o campo ip do JSON

        //fazemos a consulta e pedimos para esperar a resposta da API (AWAIT)
        const response = await axios.get('https://api.abuseipdb.com/api/v2/check', {
            params: { ipAddress: ip, maxAgeInDays: 90 },
            headers: {
                'Key': process.env.ABUSEIPDB_KEY,
                'Accept': 'application/json' //pedindo para voltar em JSON
            }
        });
        
        const data = response.data.data
        //recebendo a resposta da API

        //Salvando as infos no banco
        await pool.query(
            `INSERT INTO ip_scans (ip_address, abuse_score, total_reports, country, isp, last_reported) VALUES ($1, $2, $3, $4, $5, $6)`,
            [data.ipAddress, data.abuseConfidenceScore, data.totalReports, data.countryCode, data.isp, data.lastReportedAt]
            //valores entram no lugar dos placeholders (EX:$1) para evitar SQL Injection
        );

        res.json({ sucesso: true, dados: data });
        //Retornando a resposta

    } catch (error) {
       res.status(500).json({ sucesso: false, erro: error.message});
    }
};

const getHistory = async (req, res) => {
//mesmo nn usando o "req" ele precisa estar na assinatura da função, o mesmo vale para "res"

    try {
        //consultando e guardando todos os registros da tabela
        const resultados = await pool.query (`SELECT * FROM ip_scans`);
        const dados = resultados.rows
        //filrando e guardando apenas os dados

        res.json({ sucesso: true, dados: dados });

    } catch (error) {
        res.status(500).json({ sucesso: false, erro: error.message});
    }

};

module.exports = {scanIp, getHistory};