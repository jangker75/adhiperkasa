import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const product = await prisma.product.update({
    where: { slug: "trailing-list" },
    data: { isPublished: true },
  });
  console.log("Updated:", product.name, "isPublished:", product.isPublished);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
