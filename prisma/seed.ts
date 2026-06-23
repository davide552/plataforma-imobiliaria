import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL não configurada para o seed.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const agency = await prisma.agency.upsert({
    where: { slug: "demo" },
    update: {},
    create: {
      name: "Imobiliária Demo",
      slug: "demo",
      email: "contato@imobisys.com.br",
      phone: "(48) 3000-0000",
      plan: "PROFESSIONAL",
    },
  });

  console.log(`Agência criada: ${agency.name} (${agency.id})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
