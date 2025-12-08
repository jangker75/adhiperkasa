import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Checking users in database...\n");
  
  const users = await prisma.user.findMany();
  
  if (users.length === 0) {
    console.log("❌ No users found in database!");
    console.log("Run: npm run db:seed");
    return;
  }
  
  console.log("Found users:");
  for (const user of users) {
    console.log(`- Email: ${user.email}`);
    console.log(`  Name: ${user.name}`);
    console.log(`  Role: ${user.role}`);
    console.log(`  Password hash: ${user.password.substring(0, 20)}...`);
    
    // Test password
    const testPassword = "admin123";
    const isValid = await bcrypt.compare(testPassword, user.password);
    console.log(`  Password "admin123" valid: ${isValid}`);
    console.log("");
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
