import { PrismaClient } from "@prisma/client";
import { SEEDED_RECOMMENDATIONS } from "../lib/recommendations";

// Load local env files if present (Node 20.12+/26 native loader)
for (const envFile of [".env.local", ".env"]) {
  try {
    process.loadEnvFile?.(envFile);
  } catch {
    // Ignore missing env files
  }
}

if (!process.env.DATABASE_URL) {
  console.error(
    "ERROR: DATABASE_URL is not set. Create a .env file with DATABASE_URL (see .env.example) and re-run `pnpm run seed:recommendations`.",
  );
  process.exit(1);
}

const prisma = new PrismaClient();

async function main() {
  for (const rec of SEEDED_RECOMMENDATIONS) {
    const existing = await prisma.recommendation.findFirst({
      where: {
        authorName: rec.authorName,
        date: rec.date,
      },
    });

    const data = {
      order: rec.order ?? 0,
      authorName: rec.authorName,
      authorRole: rec.authorRole,
      authorCompany: rec.authorCompany,
      relationship: rec.relationship,
      date: rec.date,
      content: rec.content,
      tags: rec.tags ?? [],
      source: rec.source ?? "LinkedIn",
      authorProfileUrl: rec.authorProfileUrl ?? null,
      documentUrl: rec.documentUrl ?? null,
      authorAvatarUrl: rec.authorAvatarUrl ?? null,
      featured: rec.featured ?? false,
    };

    if (existing) {
      await prisma.recommendation.update({
        where: { id: existing.id },
        data,
      });
      console.log(`UPDATED: ${rec.authorName} (${rec.date})`);
    } else {
      await prisma.recommendation.create({ data });
      console.log(`CREATED: ${rec.authorName} (${rec.date})`);
    }
  }

  console.log("Done seeding recommendations.");
}

main()
  .catch((e) => {
    console.error("Failed to seed recommendations:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
