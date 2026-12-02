const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');
require('dotenv').config();

async function main() {
  const adapter = new PrismaMariaDb({ connectionString: process.env.DATABASE_URL });
  const prisma = new PrismaClient({ adapter });
  const hash = await bcrypt.hash('123456', 10);
  await prisma.usuario.deleteMany({ where: { email: 'ana@clinica.com' } });
  await prisma.usuario.create({ data: { nome: 'Ana Admin', email: 'ana@clinica.com', senha_hash: hash } });
  console.log('Usuário criado! Login: ana@clinica.com / 123456');
  await prisma.$disconnect();
}
main();