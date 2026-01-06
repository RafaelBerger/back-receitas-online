import pkg from "@prisma/client";
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

async function testConnection() {
  try {
    await prisma.$connect();
    console.log("✅ Conectado ao banco de dados no Supabase com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao conectar ao banco:", error);
  }
}

testConnection();

export { prisma };
