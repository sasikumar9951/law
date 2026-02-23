import { PrismaClient } from "../src/generated/prisma";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const SALT_ROUNDS = 10;

  // Hash passwords
  const adminPassword = await bcrypt.hash("admin123", SALT_ROUNDS);
  const managerPassword = await bcrypt.hash("manager123", SALT_ROUNDS);

  // Delete existing users (optional - comment out if you don't want this)
  await prisma.user.deleteMany({});

  // Create Admin user
  const adminUser = await prisma.user.create({
    data: {
      name: "Administrator",
      email: "admin@example.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  console.log("✓ Admin user created:", adminUser);

  // Create Service Manager user
  const managerUser = await prisma.user.create({
    data: {
      name: "Service Manager",
      email: "manager@example.com",
      password: managerPassword,
      role: "SERVICE_MANAGER",
    },
  });

  console.log("✓ Service Manager user created:", managerUser);

  console.log("\n🎉 Database seeded successfully!");
  console.log("\nTest Credentials:");
  console.log("─────────────────────────────────");
  console.log("Admin Account:");
  console.log("  Email: admin@example.com");
  console.log("  Password: admin123");
  console.log("\nService Manager Account:");
  console.log("  Email: manager@example.com");
  console.log("  Password: manager123");
  console.log("─────────────────────────────────\n");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
