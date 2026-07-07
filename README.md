# 🛡️ IP Reputation Scanner API

API REST que consulta a reputação de qualquer endereço IP na base pública da **AbuseIPDB** e mantém um histórico persistente de todas as consultas em um banco **PostgreSQL**.

Projeto construído com **Node.js + Express**, focado em consumo de API externa, persistência de dados e boas práticas básicas de arquitetura backend (separação em rotas, controllers e camada de acesso a dados).

---

## 📌 Sobre o projeto

A ideia surgiu de um projeto anterior de automação de auditoria de logs, onde eu conseguia identificar IPs maliciosos tentando se conectar a um sistema. Faltava um passo: **entender o nível de risco desses IPs** — de onde vêm, quantas vezes já foram reportados, qual a reputação deles. Essa API resolve exatamente isso.

Na prática, ela funciona como uma camada própria sobre a AbuseIPDB: qualquer IP consultado fica registrado no seu próprio banco de dados, formando um histórico que você controla.

---

## 🚀 Tecnologias utilizadas

| Tecnologia | Função no projeto |
|---|---|
| **Node.js** | Ambiente de execução do backend |
| **Express** | Criação das rotas e do servidor HTTP |
| **Axios** | Consumo da API externa AbuseIPDB |
| **PostgreSQL** | Armazenamento persistente dos resultados |
| **dotenv** | Gerenciamento de variáveis de ambiente |

---

## 🏗️ Arquitetura

O projeto segue uma separação simples de responsabilidades:

```
ip-reputation-scanner-api/
├── index.js                  # ponto de entrada: sobe o servidor Express
├── config/
│   └── database.js           # conexão (pool) com o PostgreSQL
├── controllers/
│   └── scanController.js     # regras de negócio: consulta a API e salva no banco
├── routes/
│   └── scan.js                # define os endpoints e liga cada um ao controller
├── package.json
└── .env                       # variáveis de ambiente (não versionado)
```

**Fluxo de uma requisição:**

```
Cliente (Insomnia/Postman/Frontend)
        │
        ▼
   routes/scan.js  ──►  define qual controller trata a rota
        │
        ▼
controllers/scanController.js  ──►  consulta a AbuseIPDB via Axios
        │
        ▼
   config/database.js  ──►  salva o resultado no PostgreSQL
        │
        ▼
     Resposta JSON para o cliente
```

---

## ⚙️ Endpoints disponíveis

### `POST /scan/ip`
Consulta um IP na AbuseIPDB e salva o resultado no banco.

**Body (JSON):**
```json
{
  "ip": "118.25.6.39"
}
```

**Resposta de sucesso (200):**
```json
{
  "sucesso": true,
  "dados": {
    "ipAddress": "118.25.6.39",
    "abuseConfidenceScore": 0,
    "countryCode": "CN",
    "isp": "Tencent Cloud Computing (Beijing) Co., Ltd",
    "totalReports": 2,
    "lastReportedAt": "2026-05-22T10:29:16.000Z"
  }
}
```

### `GET /scan/history`
Retorna todos os IPs já consultados anteriormente, direto do banco local.

**Resposta de sucesso (200):**
```json
{
  "sucesso": true,
  "dados": [
    {
      "id": 1,
      "ip_address": "118.25.6.39",
      "abuse_score": 0,
      "total_reports": 2,
      "country": "CN",
      "isp": "Tencent Cloud Computing (Beijing) Co., Ltd",
      "last_reported": "2026-05-22T10:29:16.000Z",
      "created_at": "2026-07-07T16:37:34.294Z"
    }
  ]
}
```

---

## 🕹️ Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado
- [PostgreSQL](https://www.postgresql.org/download/) instalado e rodando
- Uma chave de API gratuita da [AbuseIPDB](https://www.abuseipdb.com/)

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/ip-reputation-scanner-api.git
cd ip-reputation-scanner-api
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Crie o banco de dados
Acesse o PostgreSQL e execute:
```sql
CREATE DATABASE ip_monitor;
```

Conecte-se a ele e crie a tabela:
```sql
CREATE TABLE ip_scans (
    id SERIAL PRIMARY KEY,
    ip_address VARCHAR(45),
    abuse_score INT,
    total_reports INT,
    country VARCHAR(10),
    isp VARCHAR(255),
    last_reported TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### 4. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ip_monitor
DB_USER=postgres
DB_PASSWORD=sua_senha
ABUSEIPDB_KEY=sua_chave_da_abuseipdb
```

### 5. Suba o servidor
```bash
node index.js
```

Se tudo estiver certo, o terminal exibe:
```
Servidor rodando na porta 3000
```

### 6. Teste a API
Use o [Insomnia](https://insomnia.rest/) ou [Postman](https://www.postman.com/) para enviar as requisições:

- **POST** `http://localhost:3000/scan/ip` com o body `{ "ip": "118.25.6.39" }`
- **GET** `http://localhost:3000/scan/history`

---

## 🧠 O que aprendi

Este foi meu primeiro contato prático com desenvolvimento backend em Node.js. Os maiores aprendizados foram:

- Entender como o Express organiza rotas, controllers e a comunicação entre eles
- Consumir uma API externa de forma assíncrona com Axios, tratando erros de requisição
- Persistir dados em um banco PostgreSQL usando queries parametrizadas (`$1, $2, ...`) para evitar SQL Injection
- Estruturar variáveis de ambiente sensíveis (senhas, chaves de API) com `dotenv`, mantendo-as fora do controle de versão

## 🔭 Próximos passos

Ideias para evoluir o projeto:

- [ ] Validar o formato do IP antes de consultar a API externa
- [ ] Endpoint para deletar registros do histórico
- [ ] Rate limiting próprio para não estourar o limite gratuito da AbuseIPDB
- [ ] Migração para TypeScript
- [ ] Testes automatizados (Jest ou Supertest)

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.
