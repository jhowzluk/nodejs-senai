// Sistema de Controle de Estoque — API Node.js + Express + MySQL.
require("dotenv").config();
const express = require("express");
const authRoutes = require("./src/routes/authRoutes");
const produtoRoutes = require("./src/routes/produtoRoutes");
const movimentacaoRoutes = require("./src/routes/movimentacaoRoutes");

const app = express();
app.use(express.json());

// Log de cada requisição.
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/produtos", produtoRoutes);
app.use("/api/movimentacoes", movimentacaoRoutes);

// Rota raiz de boas-vindas e status da API.
app.get("/", (req, res) => {
  res.json({
    sistema: "Sistema de Controle de Estoque",
    status: "operacional",
    timestamp: new Date().toISOString(),
    versao: "1.0.0"
  });
});

// Middleware centralizado de tratamento de erros (Evita vazamento de stacktraces).
app.use((err, req, res, next) => {
  console.error("Erro interno detectado:", err.stack);
  res.status(500).json({ erro: "Ocorreu um erro interno no servidor." });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Controle de Estoque em http://localhost:${PORT}`));
