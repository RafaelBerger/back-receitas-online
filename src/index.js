import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// Importa a instância do prisma que você criou no outro arquivo
// Certifique-se de colocar o caminho correto (ex: ./db.js ou ./prisma.js)
import { prisma } from "./db-connection.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Rota de teste para ver se o servidor responde
app.get("/status", async (req, res) => {
  try {
    // Teste rápido: contar quantos usuários existem no banco
    const userCount = await prisma.user.count();
    res.json({
      message: "Servidor e Banco funcionando!",
      total_users: userCount,
    });
  } catch (error) {
    res.status(500).json({ error: "Erro ao acessar o banco de dados." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
