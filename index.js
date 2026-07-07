const express = require('express');
//Importamos a biblioteca EXPRESS
const app = express();
//criamos a plicação, ela é como se fosse o servidor onde vamos definir as rotas
const PORT = 3000;
//definimos a porta que sera utilizada
const scanRouter = require("./routes/scan");
//importando o scan

app.use(express.json());
//Ensinando o servidor a entender requisições no formato JSON

app.use('/scan', scanRouter);
//adicionando o router para ser utilizado na aplicação

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
}); //faz o servidor começar a escutar requisições na porta 3000 e o console.log confirma o exito