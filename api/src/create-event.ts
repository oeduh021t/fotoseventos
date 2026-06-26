import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const event = await prisma.event.create({
    data: {
      name: "Casamento Eduardo 2026",
      code: "casamento2026",
    }
  });
  console.log("🚀 Evento criado com sucesso:", event);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
