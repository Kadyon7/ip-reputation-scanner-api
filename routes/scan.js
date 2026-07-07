const express = require('express');
const router =express.Router();
//criando router para definir a rota utilizada em "scan.js"
const scanController = require('../controllers/scanController');

router.post('/ip', scanController.scanIp);
//quando chegar uma requisição POST no caminho /ip, o router vai chamar uma função específica do controller
router.get('/history', scanController.getHistory);
//quando chegar uma requisição GET no caminho /history, o router vai chamar uma função específica do controller.

module.exports = router;