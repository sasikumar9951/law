const { PrismaClient } = require("./src/generated/prisma");

const prisma = new PrismaClient();

async function checkMetaTags() {
  try {
    const services = await prisma.service.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        metaTitle: true,
        metaDescription: true,
      },
      take: 20,
    });

    console.log("\n=== SERVICE META TAGS CHECK ===\n");

    let withMeta = 0;
    let withoutMeta = 0;

    services.forEach((service) => {
      if (service.metaTitle || service.metaDescription) {
        withMeta++;
        console.log(`✅ ${service.name}`);
        console.log(`   Title: ${service.metaTitle || "NOT SET"}`);
        console.log(
          `   Desc: ${service.metaDescription ? service.metaDescription.substring(0, 50) + "..." : "NOT SET"}\n`
        );
      } else {
        withoutMeta++;
        console.log(`❌ ${service.name} - NO META TAGS\n`);
      }
    });

    console.log(`\n=== SUMMARY ===`);
    console.log(`Services with meta tags: ${withMeta}`);
    console.log(`Services without meta tags: ${withoutMeta}`);
    console.log(`Total checked: ${services.length}`);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

checkMetaTags();
