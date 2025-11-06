import { createRequire } from 'module';
import bcrypt from 'bcryptjs';

// Use dynamic import for Prisma since it's ESM
const prismaModule = await import('../src/generated/prisma/client.js');
const { PrismaClient } = prismaModule;

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2] || 'admin@iusa.ie';
  const password = process.argv[3] || 'changeme123';
  const name = process.argv[4] || 'Admin User';

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: hashedPassword,
      name,
    },
    create: {
      email,
      password: hashedPassword,
      name,
      role: 'admin',
    },
  });

  console.log(`Admin user created/updated: ${user.email}`);
  console.log(`Password: ${password}`);
  console.log('\n⚠️  Please change the default password after first login!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

